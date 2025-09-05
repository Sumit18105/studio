
'use client';

import { useRouter, usePathname } from 'next/navigation';
import React, { useEffect } from 'react';
import { HeartPulse } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const unauthenticatedRoutes = ['/', '/login', '/signup'];
const counselorRoutes = ['/counselor/dashboard', '/counselor/profile'];
const studentRoutes = [
    '/home', 
    '/chat', 
    '/book-appointment', 
    '/my-appointments', 
    '/games', 
    '/breathing-exercise', 
    '/quiz', 
    '/binaural-beats', 
    '/meditation', 
    '/yoga'
];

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
  const { user, role, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;

    const isCounselorRoute = counselorRoutes.some(route => pathname.startsWith(route));
    const isStudentRoute = studentRoutes.some(route => pathname.startsWith(route));
    const isUnauthenticatedRoute = unauthenticatedRoutes.includes(pathname);

    if (user) {
      // User is logged in
      if (isUnauthenticatedRoute) {
        // If logged in user is on a public page, redirect them to their dashboard
        router.push(role === 'counselor' ? '/counselor/dashboard' : '/home');
      } else if (role === 'student' && isCounselorRoute) {
        // If a student tries to access a counselor route, redirect to student home
        router.push('/home');
      } else if (role === 'counselor' && isStudentRoute) {
        // If a counselor tries to access a student route, redirect to counselor dashboard
        router.push('/counselor/dashboard');
      }
    } else {
      // User is not logged in
      if (!isUnauthenticatedRoute) {
        // If not logged in and on a protected page, redirect to login
        router.push('/login');
      }
    }
  }, [user, role, loading, pathname, router]);
  
  // While loading authentication state, show a loader.
  // Also show a loader if we are about to redirect.
  if (loading || (user && unauthenticatedRoutes.includes(pathname)) || (!user && !unauthenticatedRoutes.includes(pathname))) {
    return <FullScreenLoader />;
  }
  
  return <>{children}</>;
}
