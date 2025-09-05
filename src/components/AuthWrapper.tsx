
'use client';

import { useRouter, usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { HeartPulse } from 'lucide-react';

const unauthenticatedRoutes = ['/', '/login', '/signup'];
const counselorRoutes = ['/counselor/dashboard', '/counselor/profile'];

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
  const [isVerifying, setIsVerifying] = useState<boolean>(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isLoggedIn = localStorage.getItem('isLoggedIn');
      const userRole = localStorage.getItem('userRole');
      const isCounselorRoute = counselorRoutes.some(route => pathname.startsWith(route));
      const isUnauthenticatedRoute = unauthenticatedRoutes.includes(pathname);

      if (isLoggedIn) {
        if (isUnauthenticatedRoute) {
          // If logged in and on a public page, redirect to the correct dashboard
          if (userRole === 'counselor') {
            router.push('/counselor/dashboard');
          } else {
            router.push('/home');
          }
        } else if (userRole === 'student' && isCounselorRoute) {
           // If a student tries to access a counselor route, redirect to home
          router.push('/home');
        } else if (userRole === 'counselor' && !isCounselorRoute) {
           // If a counselor tries to access a non-counselor student route, redirect to dashboard
           router.push('/counselor/dashboard');
        }
        else {
          setIsVerifying(false);
        }
      } else {
        // Not logged in
        if (!isUnauthenticatedRoute) {
          // If not logged in and on a protected page, redirect to login
          router.push('/login');
        } else {
          setIsVerifying(false);
        }
      }
    }
  }, [pathname, router]);

  if (isVerifying) {
    return <FullScreenLoader />;
  }
  
  return <>{children}</>;
}
