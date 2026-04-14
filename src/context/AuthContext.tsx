import React, { createContext, useContext, useMemo, useState } from "react";
import { mockUser } from "../mock/user";

type Session =
  | { isAuthenticated: false; isIncognito: false; user: null }
  | { isAuthenticated: false; isIncognito: true; user: null }
  | { isAuthenticated: true; isIncognito: false; user: { id: string; name: string; email: string } };

type AuthContextValue = {
  session: Session;
  startIncognito: () => void;
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider(props: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session>({ isAuthenticated: false, isIncognito: false, user: null });

  const value = useMemo<AuthContextValue>(() => {
    return {
      session,
      startIncognito: () => setSession({ isAuthenticated: false, isIncognito: true, user: null }),
      login: () => setSession({ isAuthenticated: true, isIncognito: false, user: mockUser }),
      signup: () => setSession({ isAuthenticated: true, isIncognito: false, user: mockUser }),
      logout: () => setSession({ isAuthenticated: false, isIncognito: false, user: null })
    };
  }, [session]);

  return <AuthContext.Provider value={value}>{props.children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

