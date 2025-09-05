
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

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
    // This effect runs once on mount to check the "logged in" state.
    try {
      if (typeof window !== 'undefined') {
        const isDemoUser = localStorage.getItem('isDemoUser') === 'true';
        if (isDemoUser) {
            const demoUserEmail = localStorage.getItem('demoUserEmail');
            const userRole = localStorage.getItem('userRole');
            setUser({ email: demoUserEmail });
            setRole(userRole);
        }
      }
    } catch (error) {
      console.error("Error reading from localStorage", error);
    } finally {
        setLoading(false);
    }
  }, []);

  const logout = async () => {
    if (typeof window !== 'undefined') {
        try {
            // Clear all relevant keys for a full logout
            localStorage.removeItem('userRole');
            localStorage.removeItem('isDemoUser');
            localStorage.removeItem('demoUserEmail');
            localStorage.removeItem('appointments'); // Also clear any user-specific data
            localStorage.removeItem('quizHistory');
            
            setUser(null);
            setRole(null);
            
            // Full page reload to ensure all state is cleared and the app is reset
            window.location.href = '/login'; 
        } catch (error) {
            console.error("Error clearing localStorage during logout", error);
             // Still attempt to redirect even if clearing fails
            window.location.href = '/login';
        }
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

    