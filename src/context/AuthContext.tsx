
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';

type AuthContextType = {
  user: { email: string | null } | null;
  role: string | null;
  loading: boolean;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<{ email: string | null } | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isDemoUser = localStorage.getItem('isDemoUser') === 'true';
      if (isDemoUser) {
          const demoUserEmail = localStorage.getItem('demoUserEmail');
          const mockUser = { email: demoUserEmail };
          setUser(mockUser);
          setRole(localStorage.getItem('userRole'));
      }
    }
    setLoading(false);
  }, []);

  const logout = async () => {
    if (typeof window !== 'undefined') {
        localStorage.removeItem('userRole');
        localStorage.removeItem('isDemoUser');
        localStorage.removeItem('demoUserEmail');
        setUser(null);
        setRole(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
