
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';

type AuthContextType = {
  user: User | null;
  role: string | null;
  loading: boolean;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Demo user handling
    const isDemoUser = typeof window !== 'undefined' && localStorage.getItem('isDemoUser') === 'true';
    if (isDemoUser) {
        const demoUserEmail = localStorage.getItem('demoUserEmail');
        const mockUser = {
            email: demoUserEmail,
        } as User;
        setUser(mockUser);
        setRole(localStorage.getItem('userRole'));
        setLoading(false);
    } else {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
          if (user) {
            setUser(user);
            if (typeof window !== 'undefined') {
              const storedRole = localStorage.getItem('userRole');
              setRole(storedRole);
            }
          } else {
            setUser(null);
            setRole(null);
            if (typeof window !== 'undefined') {
              localStorage.removeItem('userRole');
              localStorage.removeItem('isDemoUser');
              localStorage.removeItem('demoUserEmail');
            }
          }
          setLoading(false);
        });

        return () => unsubscribe();
    }
  }, []);

  const logout = async () => {
    if (typeof window !== 'undefined' && localStorage.getItem('isDemoUser') === 'true') {
        localStorage.removeItem('userRole');
        localStorage.removeItem('isDemoUser');
        localStorage.removeItem('demoUserEmail');
        const studentEmail = user?.email;
        if (studentEmail) {
            // Optional: remove the demo student account on logout if desired
            // localStorage.removeItem(`student_${studentEmail}`);
        }
        setUser(null);
        setRole(null);
    } else {
        await signOut(auth);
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
