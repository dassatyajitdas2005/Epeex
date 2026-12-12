import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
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
  signUp: (params: { displayName: string; email: string; password: string }) => Promise<void>;
  login: (params: { email: string; password: string }) => Promise<void>;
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
    }

    const sub = await fetchUserSubscription(user.uid);
    setSubscription(sub);
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        try {
          await loadUserProfile(user);
        } catch (err) {
          console.error('Error loading user profile:', err);
        }
      } else {
        setProfile(null);
        setSubscription(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [loadUserProfile]);

  const signUp = async ({
    displayName,
    email,
    password,
  }: {
    displayName: string;
    email: string;
    password: string;
  }) => {
    if (!auth || !db) {
      throw new Error('Firebase Authentication is not configured in this environment.');
    }
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await updateProfile(credential.user, { displayName: displayName.trim() });
    const now = new Date().toISOString();
    const newProfile: UserProfile = {
      uid: credential.user.uid,
      displayName: displayName.trim(),
      email: email.trim(),
      role: 'free',
      createdAt: now,
      updatedAt: now,
    };
    await setDoc(doc(db, 'users', credential.user.uid), newProfile);
    setProfile(newProfile);
  };

  const login = async ({ email, password }: { email: string; password: string }) => {
    if (!auth) {
      throw new Error('Firebase Authentication is not configured in this environment.');
    }
    await signInWithEmailAndPassword(auth, email.trim(), password);
  };

  const logout = async () => {
    if (!auth) return;
    await signOut(auth);
    setProfile(null);
    setSubscription(null);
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

  let effectiveRole: 'visitor' | UserRole = 'visitor';
  if (profile) {
    if (profile.role === 'admin') {
      effectiveRole = 'admin';
    } else if (profile.role === 'pro' || subscription?.status === 'active') {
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
        login,
        logout,
        resetPassword,
        updateUserProfile,
        refreshSubscription,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
