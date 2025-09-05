
'use client';

import { useRouter, usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { HeartPulse } from 'lucide-react';

const unauthenticatedRoutes = ['/', '/login', '/signup'];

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

  if (!isAuthenticated && !unauthenticatedRoutes.includes(pathname)) {
    return <FullScreenLoader />;
  }

  if (isAuthenticated && unauthenticatedRoutes.includes(pathname)) {
    return <FullScreenLoader />;
  }
  
  return <>{children}</>;
}
