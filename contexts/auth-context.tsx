import React, { createContext, useCallback, useContext, useState } from 'react';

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
  login: (email: string, password: string) => void;
  register: (email: string, password: string) => void;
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

  const login = useCallback((email: string, _password: string) => {
    setUser({ email, needsAccountSetup: false });
  }, []);

  const register = useCallback((email: string, _password: string) => {
    setUser({ email, needsAccountSetup: true });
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

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value: AuthContextValue = {
    user,
    isAuthenticated: !!user,
    needsAccountSetup: user?.needsAccountSetup ?? false,
    login,
    register,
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
