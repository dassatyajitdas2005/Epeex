import { collection, doc, getDoc, getDocs, orderBy, query, where } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '@/lib/firebase';
import type { PaymentRecord, Subscription } from '@/types';

export async function fetchUserSubscription(uid?: string): Promise<Subscription | null> {
  if (!uid || !isFirebaseConfigured || !db) return null;
  const snap = await getDoc(doc(db, 'subscriptions', uid));
  return snap.exists() ? (snap.data() as Subscription) : null;
}

export async function fetchUserPayments(uid?: string): Promise<PaymentRecord[]> {
  if (!uid || !isFirebaseConfigured || !db) return [];
  const snap = await getDocs(
    query(collection(db, 'payments'), where('uid', '==', uid), orderBy('createdAt', 'desc'))
  );
  return snap.docs.map((d) => d.data() as PaymentRecord);
}

export interface CreateOrderResponse {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
}

export async function createRazorpayOrder(): Promise<CreateOrderResponse> {
  const currentUser = auth?.currentUser;
  if (!currentUser) {
    throw new Error('Please sign in before starting a Pro subscription checkout.');
  }

  const idToken = await currentUser.getIdToken();
  const res = await fetch('/api/razorpay/create-order', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({ plan: 'pro_monthly' }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to initiate payment order.');
  }
  return data as CreateOrderResponse;
}

export async function verifyRazorpayPaymentOnServer(payload: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}): Promise<{ verified: boolean; status: string }> {
  const currentUser = auth?.currentUser;
  if (!currentUser) {
    throw new Error('Authentication session missing during verification.');
  }

  const idToken = await currentUser.getIdToken();
  const res = await fetch('/api/razorpay/verify-payment', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Server payment verification failed.');
  }

  return data as { verified: boolean; status: string };
}

export function loadRazorpayCheckoutScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve(false);
      return;
    }
    if ((window as unknown as { Razorpay?: unknown }).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}
