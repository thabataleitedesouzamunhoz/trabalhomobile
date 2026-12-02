import React, { createContext, useContext, useState } from 'react';
import { AppUser } from '../types';
import { authenticate } from '../services/storage';

interface AuthValue { currentUser: AppUser | null; loading: boolean; signIn: (username: string, password: string) => Promise<boolean>; signOut: () => void; }
const AuthContext = createContext<AuthValue | undefined>(undefined);
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(false);
  async function signIn(username: string, password: string) {
    setLoading(true);
    try { const user = await authenticate(username, password); setCurrentUser(user); return Boolean(user); }
    finally { setLoading(false); }
  }
  return <AuthContext.Provider value={{ currentUser, loading, signIn, signOut: () => setCurrentUser(null) }}>{children}</AuthContext.Provider>;
}
export function useAuth() { const value = useContext(AuthContext); if (!value) throw new Error('useAuth deve estar dentro de AuthProvider'); return value; }
