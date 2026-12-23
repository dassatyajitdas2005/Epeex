import { collection, doc, getDoc, getDocs, orderBy, query, where } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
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
