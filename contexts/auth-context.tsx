import React, { createContext, useCallback, useContext, useState } from 'react';
import { Platform } from 'react-native';
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { firebaseAuth } from '@/firebase/config';

type AuthUser = {
  email: string;
  needsAccountSetup?: boolean;
  profilePhotoUri?: string | null;
  firstName?: string;
  lastName?: string;
  homepageRedirect?: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  needsAccountSetup: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  completeAccountSetup: (data: {
    profilePhotoUri?: string | null;
    firstName: string;
    lastName: string;
    homepageRedirect?: string;
  }) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    const credential = await signInWithEmailAndPassword(firebaseAuth, email, password);
    setUser({
      email: credential.user.email ?? email,
      needsAccountSetup: false,
    });
  }, []);

  const register = useCallback(async (email: string, password: string) => {
    const credential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
    setUser({
      email: credential.user.email ?? email,
      needsAccountSetup: true,
    });
  }, []);

  const signInWithGoogle = useCallback(async () => {
    // Web: use Firebase Auth popup flow
    if (Platform.OS === 'web') {
      const provider = new GoogleAuthProvider();
      const { user } = await signInWithPopup(firebaseAuth, provider);

      setUser({
        email: user.email ?? '',
        needsAccountSetup: false,
      });
      return;
    }

    // Native: Google sign-in not wired in this build
    throw new Error('Google sign-in is only available on the web in this build.');
  }, []);

  const completeAccountSetup = useCallback(
    (data: {
      profilePhotoUri?: string | null;
      firstName: string;
      lastName: string;
      homepageRedirect?: string;
    }) => {
      setUser((prev) =>
        prev
          ? {
              ...prev,
              ...data,
              needsAccountSetup: false,
            }
          : null
      );
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await signOut(firebaseAuth);
    } catch {
      // ignore sign-out errors
    }
    setUser(null);
  }, []);

  const value: AuthContextValue = {
    user,
    isAuthenticated: !!user,
    needsAccountSetup: user?.needsAccountSetup ?? false,
    login,
    register,
    signInWithGoogle,
    completeAccountSetup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
