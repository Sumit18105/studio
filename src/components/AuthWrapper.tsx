
'use client';

import { useRouter, usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { HeartPulse } from 'lucide-react';

const unauthenticatedRoutes = ['/', '/login', '/signup'];
const counselorRoutes = ['/counselor/dashboard'];

function FullScreenLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <HeartPulse className="h-16 w-16 text-primary animate-pulse" />
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}

export default function AuthWrapper({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const checkAuth = () => {
      if (typeof window !== 'undefined') {
        const loggedIn = localStorage.getItem('isLoggedIn');
        if (loggedIn) {
          setIsAuthenticated(true);
          if (unauthenticatedRoutes.includes(pathname)) {
            // For this prototype, we'll just assume one type of logged in user.
            // In a real app, you'd check the user's role.
            // If they are a counselor, redirect to counselor dash.
            // For now, we go to student home.
            router.push('/home');
          }
        } else {
          setIsAuthenticated(false);
          if (!unauthenticatedRoutes.includes(pathname)) {
            router.push('/login');
          }
        }
      }
    };
    checkAuth();
  }, [pathname, router]);

  if (isAuthenticated === null) {
    return <FullScreenLoader />;
  }

  // Allow access to counselor routes if authenticated
  if (isAuthenticated && counselorRoutes.some(route => pathname.startsWith(route))) {
     return <>{children}</>;
  }

  if (!isAuthenticated && !unauthenticatedRoutes.includes(pathname)) {
    return <FullScreenLoader />;
  }

  if (isAuthenticated && unauthenticatedRoutes.includes(pathname)) {
    return <FullScreenLoader />;
  }
  
  return <>{children}</>;
}
