import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

function getServiceAccount() {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) {
    throw new Error('Server configuration missing: FIREBASE_SERVICE_ACCOUNT_JSON');
  }
  return JSON.parse(raw);
}

export function getFirebaseAdmin() {
  if (getApps().length === 0) {
    initializeApp({
      credential: cert(getServiceAccount()),
    });
  }
  return {
    adminAuth: getAuth(),
    adminDb: getFirestore(),
  };
}

export async function verifyBearerUser(authHeader?: string): Promise<string> {
  if (!authHeader?.startsWith('Bearer ')) {
    throw new Error('Missing Authorization Bearer token');
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const { adminAuth } = getFirebaseAdmin();
  const decoded = await adminAuth.verifyIdToken(token);
  return decoded.uid;
}
