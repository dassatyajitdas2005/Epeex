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
        error: 'Razorpay server credentials are not configured yet.',
      });
    }

    const { adminDb } = getFirebaseAdmin();
    const settingsSnap = await adminDb.doc('appSettings/global').get();
    const monthlyPriceInr =
      settingsSnap.exists && typeof settingsSnap.data()?.pricing?.monthlyPriceInr === 'number'
        ? settingsSnap.data()!.pricing.monthlyPriceInr
        : 89;

    const amountPaise = Math.round(monthlyPriceInr * 100);
    const basicAuth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

    const rzpResponse = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basicAuth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: 'INR',
        receipt: `vp_${uid.slice(0, 12)}_${Date.now()}`,
        notes: {
          uid,
          plan: 'pro_monthly',
        },
      }),
    });

    const orderData = await rzpResponse.json();
    if (!rzpResponse.ok) {
      return res.status(502).json({
        error: orderData?.error?.description || 'Failed to create Razorpay order',
      });
    }

    // Record created order in payments collection (server-side only)
    await adminDb.collection('payments').doc(orderData.id).set({
      paymentId: orderData.id,
      uid,
      orderId: orderData.id,
      amount: monthlyPriceInr,
      currency: 'INR',
      status: 'created',
      createdAt: new Date().toISOString(),
    });

    return res.status(200).json({
      orderId: orderData.id,
      amount: orderData.amount,
      currency: orderData.currency,
      keyId,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected server error';
    return res.status(401).json({ error: message });
  }
}
