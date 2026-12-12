import crypto from 'node:crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getFirebaseAdmin } from '../_lib/firebaseAdmin';

export const config = {
  api: {
    bodyParser: false,
  },
};

async function readRawBody(req: VercelRequest): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return res.status(503).json({ error: 'Webhook secret not configured.' });
  }

  try {
    const rawBody = await readRawBody(req);
    const signature = req.headers['x-razorpay-signature'];
    if (typeof signature !== 'string') {
      return res.status(400).json({ error: 'Missing X-Razorpay-Signature header.' });
    }

    const expected = crypto
      .createHmac('sha256', webhookSecret)
      .update(rawBody)
      .digest('hex');

    if (expected !== signature) {
      return res.status(400).json({ error: 'Invalid webhook signature.' });
    }

    const event = JSON.parse(rawBody.toString('utf8'));
    const { adminDb } = getFirebaseAdmin();
    const now = new Date();

    if (event.event === 'payment.captured') {
      const payment = event.payload?.payment?.entity;
      const uid = payment?.notes?.uid;
      if (uid && payment?.id) {
        const periodEnd = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
        await Promise.all([
          adminDb.collection('payments').doc(payment.id).set({
            paymentId: payment.id,
            uid,
            orderId: payment.order_id ?? '',
            amount: Math.round((payment.amount ?? 8900) / 100),
            currency: payment.currency ?? 'INR',
            status: 'captured',
            createdAt: now.toISOString(),
          }),
          adminDb.collection('subscriptions').doc(uid).set(
            {
              uid,
              planId: 'pro_monthly',
              razorpayOrderId: payment.order_id ?? '',
              status: 'active',
              currentPeriodStart: now.toISOString(),
              currentPeriodEnd: periodEnd.toISOString(),
              updatedAt: now.toISOString(),
            },
            { merge: true }
          ),
          adminDb.collection('users').doc(uid).set(
            { role: 'pro', updatedAt: now.toISOString() },
            { merge: true }
          ),
        ]);
      }
    } else if (event.event === 'subscription.cancelled' || event.event === 'subscription.halted') {
      const sub = event.payload?.subscription?.entity;
      const uid = sub?.notes?.uid;
      if (uid) {
        const nextStatus = event.event === 'subscription.cancelled' ? 'cancelled' : 'halted';
        await Promise.all([
          adminDb.collection('subscriptions').doc(uid).set(
            {
              status: nextStatus,
              updatedAt: now.toISOString(),
            },
            { merge: true }
          ),
          adminDb.collection('users').doc(uid).set(
            { role: 'free', updatedAt: now.toISOString() },
            { merge: true }
          ),
        ]);
      }
    }

    return res.status(200).json({ received: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Webhook processing failed';
    return res.status(500).json({ error: message });
  }
}
