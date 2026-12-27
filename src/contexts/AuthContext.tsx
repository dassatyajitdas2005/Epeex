import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  getRedirectResult,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { auth, db, isFirebaseConfigured } from '@/lib/firebase';
import { fetchUserSubscription } from '@/services/subscriptionService';
import type { Subscription, UserProfile, UserRole } from '@/types';

interface AuthContextValue {
  firebaseUser: User | null;
  profile: UserProfile | null;
  subscription: Subscription | null;
  effectiveRole: 'visitor' | UserRole;
  loading: boolean;
  isConfigured: boolean;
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

const inFlightSignupAlerts = new Set<string>();

async function notifyNewUserSignup(params: {
  uid: string;
  displayName: string;
  email: string;
  method: 'Email & Password' | 'Google Sign-In';
  createdAt: string;
}) {
  if (!params.email || inFlightSignupAlerts.has(params.uid)) return;
  const storageKey = `epeex_new_user_notified_${params.uid}`;
  try {
    if (window.localStorage.getItem(storageKey)) return;
  } catch {
    // ignore storage errors
  }

  inFlightSignupAlerts.add(params.uid);
  try {
    let emailSent = false;
    try {
      const res = await fetch('/api/notify-new-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      if (res.ok) {
        const data = (await res.json()) as { emailSent?: boolean };
        emailSent = Boolean(data.emailSent);
      }
    } catch {
      // fallback below
    }

    if (!emailSent) {
      const web3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
      if (web3Key) {
        const istDateTime = new Date(params.createdAt).toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        });
        try {
          const w3Res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              access_key: web3Key,
              subject: `New EPEEX User: ${params.displayName} (${params.email})`,
              from_name: 'EPEEX New User',
              name: params.displayName,
              email: params.email,
              message: `New User Signed Up on EPEEX!\nName: ${params.displayName}\nEmail: ${params.email}\nMethod: ${params.method}\nDate & Time: ${istDateTime}`,
            }),
          });
          if (w3Res.ok) {
            const w3Data = (await w3Res.json()) as { success?: boolean };
            emailSent = Boolean(w3Data.success);
          }
        } catch {
          // ignore
        }
      }
    }

    if (emailSent) {
      try {
        window.localStorage.setItem(storageKey, '1');
      } catch {
        // ignore storage errors
      }
    }
  } finally {
    inFlightSignupAlerts.delete(params.uid);
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const loadUserProfile = useCallback(async (user: User) => {
    if (!db) return;
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    const now = new Date().toISOString();

    if (snap.exists()) {
      setProfile(snap.data() as UserProfile);
    } else {
      const initialProfile: UserProfile = {
        uid: user.uid,
        displayName: user.displayName || user.email?.split('@')[0] || 'Founder',
        email: user.email || '',
        ...(user.photoURL ? { photoURL: user.photoURL } : {}),
        role: 'free',
        createdAt: now,
        updatedAt: now,
      };
      await setDoc(ref, initialProfile);
      setProfile(initialProfile);
      const isGoogle = user.providerData.some((p) => p.providerId === 'google.com');
      if (isGoogle) {
        void notifyNewUserSignup({
          uid: initialProfile.uid,
          displayName: initialProfile.displayName,
          email: initialProfile.email,
          method: 'Google Sign-In',
          createdAt: now,
        });
      }
    }

    const sub = await fetchUserSubscription(user.uid);
    setSubscription(sub);
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    const firebaseAuth = auth;
    let active = true;
    let unsubscribe: (() => void) | undefined;

    const initAuth = async () => {
      try {
        await setPersistence(firebaseAuth, browserLocalPersistence);
      } catch {
        // ignore persistence fallback
      }

      try {
        const redirectResult = await getRedirectResult(firebaseAuth);
        if (active && redirectResult?.user) {
          setFirebaseUser(redirectResult.user);
        }
      } catch (err) {
        console.error('Google redirect sign-in error:', err);
      }

      if (!active) return;

      unsubscribe = onAuthStateChanged(firebaseAuth, (user) => {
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
    };

    void initAuth();

    return () => {
      active = false;
      if (unsubscribe) unsubscribe();
    };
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
    const rawEmail = email.trim();
    if (/[A-Z]/.test(rawEmail)) {
      throw new Error('Only lowercase letters are allowed in email addresses.');
    }
    const normalizedEmail = rawEmail.toLowerCase();
    const credential = await createUserWithEmailAndPassword(auth, normalizedEmail, password);
    await updateProfile(credential.user, { displayName: displayName.trim() });
    const now = new Date().toISOString();
    const newProfile: UserProfile = {
      uid: credential.user.uid,
      displayName: displayName.trim(),
      email: normalizedEmail,
      role: 'free',
      ...(termsVersion ? { termsVersion } : {}),
      ...(termsAcceptedAt ? { termsAcceptedAt } : {}),
      createdAt: now,
      updatedAt: now,
    };
    await setDoc(doc(db, 'users', credential.user.uid), newProfile);
    setFirebaseUser(credential.user);
    setProfile(newProfile);
    await Promise.race([
      notifyNewUserSignup({
        uid: newProfile.uid,
        displayName: newProfile.displayName,
        email: newProfile.email,
        method: 'Email & Password',
        createdAt: now,
      }),
      new Promise((resolve) => setTimeout(resolve, 3500)),
    ]);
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
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    setFirebaseUser(credential.user);
  };

  const loginWithGoogle = async () => {
    if (!auth) {
      throw new Error('Firebase Authentication is not configured in this environment.');
    }
    const provider = new GoogleAuthProvider();
    try {
      const credential = await signInWithPopup(auth, provider);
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
      await signOut(auth);
      setFirebaseUser(null);
      setProfile(null);
      setSubscription(null);
      setShowLogoutConfirm(false);
      navigate('/', { replace: true });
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

  // Real-time subscription listener so Pro activates immediately without page refresh
  useEffect(() => {
    if (!firebaseUser || !db) return;
    const subRef = doc(db, 'subscriptions', firebaseUser.uid);
    const unsubscribe = onSnapshot(
      subRef,
      (snap) => {
        if (snap.exists()) {
          setSubscription(snap.data() as Subscription);
        }
      },
      () => undefined
    );
    return () => unsubscribe();
  }, [firebaseUser]);

  useEffect(() => {
    if (!firebaseUser || !db || !subscription?.currentPeriodEnd) return;
    if (subscription.status !== 'active') return;

    const endMs = new Date(subscription.currentPeriodEnd).getTime();
    if (!Number.isFinite(endMs)) return;

    const nowMs = Date.now();
    const daysLeft = Math.ceil((endMs - nowMs) / (1000 * 60 * 60 * 24));
    const periodEnd = subscription.currentPeriodEnd;
    const firestore = db;

    const triggerLifecycleEmail = async (eventType: 'expiring_soon' | 'expired') => {
      const storageKey = `epeex_lifecycle_${firebaseUser.uid}_${eventType}_${periodEnd}`;
      try {
        if (window.localStorage.getItem(storageKey)) return;
        window.localStorage.setItem(storageKey, '1');
      } catch {
        // ignore storage errors
      }

      const nowIso = new Date().toISOString();
      const fieldUpdate =
        eventType === 'expired'
          ? { status: 'expired' as const, expiredNoticeSentFor: periodEnd, updatedAt: nowIso }
          : { expiryWarningSentFor: periodEnd, updatedAt: nowIso };

      try {
        if (
          profile?.role === 'admin' ||
          firebaseUser.email?.toLowerCase() === 'dassatyajitdas2005@gmail.com'
        ) {
          await setDoc(doc(firestore, 'subscriptions', firebaseUser.uid), fieldUpdate, {
            merge: true,
          });
        }
        setSubscription((prev) => (prev ? { ...prev, ...fieldUpdate } : prev));

        const idToken = await firebaseUser.getIdToken();
        await fetch('/api/notify-pro-lifecycle', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({
            eventType,
            displayName: profile?.displayName || firebaseUser.displayName || 'Founder',
            email: profile?.email || firebaseUser.email || '',
            activatedAt: subscription.currentPeriodStart || subscription.updatedAt,
            validTill: periodEnd,
          }),
        });
      } catch {
        // Non-blocking lifecycle check
      }
    };

    if (endMs <= nowMs && subscription.expiredNoticeSentFor !== periodEnd) {
      void triggerLifecycleEmail('expired');
    } else if (daysLeft > 0 && daysLeft <= 7 && subscription.expiryWarningSentFor !== periodEnd) {
      void triggerLifecycleEmail('expiring_soon');
    }
  }, [firebaseUser, profile?.displayName, profile?.email, subscription]);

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
