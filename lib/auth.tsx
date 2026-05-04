'use client';

import { createContext, useContext, useState, useCallback } from 'react';

type DemoUser = {
  id: string;
  email: string;
  user_metadata: {
    first_name: string;
    last_name: string;
  };
};

type DemoSession = {
  access_token: string;
  user: DemoUser;
};

type AuthContextType = {
  user: DemoUser | null;
  session: DemoSession | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signInWithDemo: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  loading: false,
  signIn: async () => ({ error: null }),
  signInWithDemo: async () => {},
  signInWithGoogle: async () => {},
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [session, setSession] = useState<DemoSession | null>(null);

  const signIn = useCallback(async (email: string, _password: string) => {
    const demoUser: DemoUser = {
      id: 'demo-user-1',
      email,
      user_metadata: { first_name: 'Admin', last_name: 'User' },
    };
    const demoSession: DemoSession = {
      access_token: 'demo-token',
      user: demoUser,
    };
    setUser(demoUser);
    setSession(demoSession);
    return { error: null };
  }, []);

  const signInWithDemo = useCallback(async () => {
    const demoUser: DemoUser = {
      id: 'demo-user-1',
      email: 'admin@cms-demo.com',
      user_metadata: { first_name: 'Carlos', last_name: 'Mendoza' },
    };
    const demoSession: DemoSession = {
      access_token: 'demo-token',
      user: demoUser,
    };
    setUser(demoUser);
    setSession(demoSession);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    // Google OAuth not configured in demo mode
  }, []);

  const signOut = useCallback(async () => {
    setUser(null);
    setSession(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, session, loading: false, signIn, signInWithDemo, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
