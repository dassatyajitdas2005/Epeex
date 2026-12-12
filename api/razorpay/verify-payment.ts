import crypto from 'node:crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getFirebaseAdmin, verifyBearerUser } from '../_lib/firebaseAdmin';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const uid = await verifyBearerUser(req.headers.authorization);
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return res.status(503).json({
        error: 'Razorpay server credentials are not configured.',
      });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body ?? {};
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: 'Missing required payment verification fields.' });
    }

    // 1. Verify Razorpay Checkout signature with HMAC-SHA256
    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ error: 'Invalid payment signature.' });
    }

    // 2. Fetch payment directly from Razorpay Payments API to confirm captured/authorized status
    const basicAuth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const paymentRes = await fetch(`https://api.razorpay.com/v1/payments/${razorpay_payment_id}`, {
      headers: { Authorization: `Basic ${basicAuth}` },
    });
    const paymentData = await paymentRes.json();

    if (!paymentRes.ok || (paymentData.status !== 'captured' && paymentData.status !== 'authorized')) {
      return res.status(402).json({
        error: 'Payment has not been captured by Razorpay.',
      });
    }

    if (paymentData.order_id !== razorpay_order_id) {
      return res.status(400).json({ error: 'Order ID mismatch during payment verification.' });
    }

    // 3. Server-side Firestore updates inside Admin SDK
    const { adminDb } = getFirebaseAdmin();
    const now = new Date();
    const periodEnd = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    await Promise.all([
      adminDb.collection('payments').doc(razorpay_payment_id).set({
        paymentId: razorpay_payment_id,
        uid,
        orderId: razorpay_order_id,
        amount: Math.round((paymentData.amount ?? 8900) / 100),
        currency: paymentData.currency ?? 'INR',
        status: paymentData.status,
        createdAt: now.toISOString(),
      }),
      adminDb.collection('subscriptions').doc(uid).set({
        uid,
        planId: 'pro_monthly',
        razorpayOrderId: razorpay_order_id,
        status: 'active',
        currentPeriodStart: now.toISOString(),
        currentPeriodEnd: periodEnd.toISOString(),
        updatedAt: now.toISOString(),
      }),
      adminDb.collection('users').doc(uid).set(
        {
          role: 'pro',
          updatedAt: now.toISOString(),
        },
        { merge: true }
      ),
    ]);

    return res.status(200).json({ verified: true, status: 'active' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Verification error';
    return res.status(500).json({ error: message });
  }
}
