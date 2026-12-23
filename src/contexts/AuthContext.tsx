import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getRedirectResult,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '@/lib/firebase';
import { fetchUserSubscription } from '@/services/subscriptionService';
import type { Subscription, UserProfile, UserRole } from '@/types';

const DEVICE_ID_STORAGE_KEY = 'epeex_device_id_v1';
const SINGLE_DEVICE_ERROR =
  'This account is already logged in on another device. Please log out from that device first, then log in here.';

function getDeviceSessionId(): string {
  try {
    const existing = localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `dev_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(DEVICE_ID_STORAGE_KEY, generated);
    return generated;
  } catch {
    return `dev_${Date.now()}`;
  }
}

interface AuthContextValue {
  firebaseUser: User | null;
  profile: UserProfile | null;
  subscription: Subscription | null;
  effectiveRole: 'visitor' | UserRole;
  loading: boolean;
  isConfigured: boolean;
  sessionConflictError: string | null;
  clearSessionConflictError: () => void;
  signUp: (params: {
    displayName: string;
    email: string;
    password: string;
    termsVersion?: string;
    termsAcceptedAt?: string;
  }) => Promise<void>;
  recordTermsAcceptance: (termsVersion: string) => Promise<void>;
  login: (params: { email: string; password: string }) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateUserProfile: (params: { displayName: string; photoURL?: string }) => Promise<void>;
  refreshSubscription: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [sessionConflictError, setSessionConflictError] = useState<string | null>(null);

  const clearSessionConflictError = useCallback(() => {
    setSessionConflictError(null);
  }, []);

  const claimSingleDeviceSession = useCallback(async (user: User) => {
    if (!db || !auth) return;
    const myDeviceId = getDeviceSessionId();
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    const now = new Date().toISOString();

    if (snap.exists()) {
      const data = snap.data() as UserProfile & { activeSessionId?: string | null };
      if (data.activeSessionId && data.activeSessionId !== myDeviceId) {
        await signOut(auth);
        setFirebaseUser(null);
        setProfile(null);
        setSubscription(null);
        throw new Error(SINGLE_DEVICE_ERROR);
      }
      await setDoc(ref, { activeSessionId: myDeviceId, updatedAt: now }, { merge: true });
      setProfile(data);
    } else {
      const initialProfile: UserProfile & { activeSessionId: string } = {
        uid: user.uid,
        displayName: user.displayName || user.email?.split('@')[0] || 'Founder',
        email: user.email || '',
        ...(user.photoURL ? { photoURL: user.photoURL } : {}),
        role: 'free',
        activeSessionId: myDeviceId,
        createdAt: now,
        updatedAt: now,
      };
      await setDoc(ref, initialProfile);
      setProfile(initialProfile);
    }
  }, []);

  const loadUserProfile = useCallback(async (user: User) => {
    if (!db || !auth) return;
    const myDeviceId = getDeviceSessionId();
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    const now = new Date().toISOString();

    if (snap.exists()) {
      const data = snap.data() as UserProfile & { activeSessionId?: string | null };
      if (data.activeSessionId && data.activeSessionId !== myDeviceId) {
        setSessionConflictError(SINGLE_DEVICE_ERROR);
        await signOut(auth);
        setFirebaseUser(null);
        setProfile(null);
        setSubscription(null);
        return;
      }
      if (!data.activeSessionId) {
        await setDoc(ref, { activeSessionId: myDeviceId, updatedAt: now }, { merge: true });
      }
      setProfile(data);
    } else {
      const initialProfile: UserProfile & { activeSessionId: string } = {
        uid: user.uid,
        displayName: user.displayName || user.email?.split('@')[0] || 'Founder',
        email: user.email || '',
        ...(user.photoURL ? { photoURL: user.photoURL } : {}),
        role: 'free',
        activeSessionId: myDeviceId,
        createdAt: now,
        updatedAt: now,
      };
      await setDoc(ref, initialProfile);
      setProfile(initialProfile);
    }

    const sub = await fetchUserSubscription(user.uid);
    setSubscription(sub);
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    void getRedirectResult(auth).catch((err) => {
      console.error('Google redirect sign-in error:', err);
    });

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (user) {
        const now = new Date().toISOString();
        setProfile((prev) =>
          prev && prev.uid === user.uid
            ? prev
            : {
              uid: user.uid,
              displayName: user.displayName || user.email?.split('@')[0] || 'Founder',
              email: user.email || '',
              ...(user.photoURL ? { photoURL: user.photoURL } : {}),
              role: 'free',
              createdAt: now,
              updatedAt: now,
            }
        );
        setLoading(false);
        void loadUserProfile(user).catch((err) => {
          console.error('Error loading user profile:', err);
        });
      } else {
        setProfile(null);
        setSubscription(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [loadUserProfile]);

  const signUp = async ({
    displayName,
    email,
    password,
    termsVersion,
    termsAcceptedAt,
  }: {
    displayName: string;
    email: string;
    password: string;
    termsVersion?: string;
    termsAcceptedAt?: string;
  }) => {
    if (!auth || !db) {
      throw new Error('Firebase Authentication is not configured in this environment.');
    }
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await updateProfile(credential.user, { displayName: displayName.trim() });
    const now = new Date().toISOString();
    const newProfile: UserProfile & { activeSessionId: string } = {
      uid: credential.user.uid,
      displayName: displayName.trim(),
      email: email.trim(),
      role: 'free',
      activeSessionId: getDeviceSessionId(),
      ...(termsVersion ? { termsVersion } : {}),
      ...(termsAcceptedAt ? { termsAcceptedAt } : {}),
      createdAt: now,
      updatedAt: now,
    };
    await setDoc(doc(db, 'users', credential.user.uid), newProfile);
    setProfile(newProfile);
  };

  const recordTermsAcceptance = async (termsVersion: string) => {
    const acceptedAt = new Date().toISOString();
    try {
      localStorage.setItem(
        'epeex_terms_acceptance_v1',
        JSON.stringify({ termsVersion, termsAcceptedAt: acceptedAt })
      );
    } catch {
      // ignore storage failure
    }
    if (!db || !firebaseUser) return;
    await setDoc(
      doc(db, 'users', firebaseUser.uid),
      { termsVersion, termsAcceptedAt: acceptedAt, updatedAt: acceptedAt },
      { merge: true }
    );
    setProfile((prev) =>
      prev ? { ...prev, termsVersion, termsAcceptedAt: acceptedAt, updatedAt: acceptedAt } : prev
    );
  };

  const login = async ({ email, password }: { email: string; password: string }) => {
    if (!auth) {
      throw new Error('Firebase Authentication is not configured in this environment.');
    }
    setSessionConflictError(null);
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    await claimSingleDeviceSession(credential.user);
    setFirebaseUser(credential.user);
  };

  const loginWithGoogle = async () => {
    if (!auth) {
      throw new Error('Firebase Authentication is not configured in this environment.');
    }
    setSessionConflictError(null);
    const provider = new GoogleAuthProvider();
    try {
      const credential = await signInWithPopup(auth, provider);
      await claimSingleDeviceSession(credential.user);
      setFirebaseUser(credential.user);
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/operation-not-supported-in-this-environment'
      ) {
        await signInWithRedirect(auth, provider);
        return;
      }
      throw err;
    }
  };

  const logout = async () => {
    if (!auth) return;
    setShowLogoutConfirm(true);
  };

  const confirmLogout = async () => {
    if (!auth) return;
    setLoggingOut(true);
    try {
      const currentUid = auth.currentUser?.uid || firebaseUser?.uid;
      if (db && currentUid) {
        await setDoc(
          doc(db, 'users', currentUid),
          { activeSessionId: null, updatedAt: new Date().toISOString() },
          { merge: true }
        ).catch(() => undefined);
      }
      await signOut(auth);
      setProfile(null);
      setSubscription(null);
      setShowLogoutConfirm(false);
    } finally {
      setLoggingOut(false);
    }
  };

  const resetPassword = async (email: string) => {
    if (!auth) {
      throw new Error('Firebase Authentication is not configured in this environment.');
    }
    await sendPasswordResetEmail(auth, email.trim());
  };

  const updateUserProfile = async ({
    displayName,
    photoURL,
  }: {
    displayName: string;
    photoURL?: string;
  }) => {
    if (!auth?.currentUser || !db || !profile) {
      throw new Error('You must be signed in with Firebase configured to update your profile.');
    }
    await updateProfile(auth.currentUser, {
      displayName: displayName.trim(),
      ...(photoURL !== undefined ? { photoURL: photoURL.trim() || null } : {}),
    });

    const updated: UserProfile = {
      ...profile,
      displayName: displayName.trim(),
      ...(photoURL?.trim() ? { photoURL: photoURL.trim() } : {}),
      updatedAt: new Date().toISOString(),
    };
    await setDoc(doc(db, 'users', profile.uid), updated, { merge: true });
    setProfile(updated);
  };

  const refreshSubscription = async () => {
    if (!firebaseUser) return;
    await loadUserProfile(firebaseUser);
  };

  const isSubscriptionActive = Boolean(
    subscription?.status === 'active' &&
    (!subscription.currentPeriodEnd ||
      new Date(subscription.currentPeriodEnd).getTime() > Date.now())
  );

  let effectiveRole: 'visitor' | UserRole = 'visitor';
  if (profile || firebaseUser) {
    if (
      profile?.role === 'admin' ||
      firebaseUser?.email?.toLowerCase() === 'dassatyajitdas2005@gmail.com'
    ) {
      effectiveRole = 'admin';
    } else if (profile?.role === 'pro' || isSubscriptionActive) {
      effectiveRole = 'pro';
    } else {
      effectiveRole = 'free';
    }
  }

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        profile,
        subscription,
        effectiveRole,
        loading,
        isConfigured: isFirebaseConfigured,
        sessionConflictError,
        clearSessionConflictError,
        signUp,
        recordTermsAcceptance,
        login,
        loginWithGoogle,
        logout,
        resetPassword,
        updateUserProfile,
        refreshSubscription,
      }}
    >
      {children}

      {showLogoutConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs px-4"
          onClick={() => {
            if (!loggingOut) setShowLogoutConfirm(false);
          }}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              id="logout-confirm-title"
              className="font-display text-lg font-extrabold text-[#111827]"
            >
              Log out of Epeex?
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Are you sure you want to log out? Your learning progress is safely saved to your account.
            </p>
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={loggingOut}
                onClick={() => setShowLogoutConfirm(false)}
                className="rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={loggingOut}
                onClick={() => void confirmLogout()}
                className="rounded-full bg-[#FF5A5F] px-5 py-2 text-xs font-bold text-white hover:bg-[#E0484D] transition-colors cursor-pointer disabled:opacity-50"
              >
                {loggingOut ? 'Logging out...' : 'Log out'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
