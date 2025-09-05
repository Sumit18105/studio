
'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { useTheme } from "next-themes";
import { HeartPulse, LogOut, MessageSquare, CalendarDays, ClipboardList, Menu, Gamepad2, BrainCircuit, Waves, Wind, Droplets, Mic2, Moon, Sun, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useAuth } from '@/context/AuthContext';

const navItems = [
  { href: '/home', label: 'Home', icon: HeartPulse },
  { href: '/chat', label: 'Chat', icon: MessageSquare },
  { href: '/book-appointment', label: 'Book Session', icon: CalendarDays },
  { href: '/my-appointments', label: 'Appointments', icon: ClipboardList },
  { href: '/games', label: 'Games', icon: Gamepad2 },
  { href: '/breathing-exercise', label: 'Breathe', icon: Wind },
  { href: '/quiz', label: 'Quiz', icon: BrainCircuit },
  { href: '/binaural-beats', label: 'Binaural', icon: Waves },
  { href: '/meditation', label: 'Meditation', icon: Mic2 },
  { href: '/yoga', label: 'Yoga', icon: Droplets },
  { href: '/profile', label: 'Profile', icon: User },
];

function FullScreenLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <HeartPulse className="h-16 w-16 text-primary animate-pulse" />
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { logout } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { setTheme } = useTheme();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    // When the path changes, the new page has loaded, so we can stop loading.
    setIsLoading(false);
  }, [pathname]);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error("Logout failed", error);
      setIsLoading(false);
    }
  };
  
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (pathname !== href) {
        setIsLoading(true);
    }
    if (isSheetOpen) {
      setIsSheetOpen(false);
    }
    router.push(href);
  };

  const NavLink = ({ href, label, icon: Icon, isMobile = false }: { href: string, label: string, icon: React.ElementType, isMobile?: boolean }) => {
     const Component = (
       <Link
          href={href}
          onClick={(e) => handleLinkClick(e, href)}
          className={cn(
            isMobile 
             ? `flex items-center gap-3 text-lg font-medium transition-colors hover:text-primary ${pathname === href ? 'text-primary' : 'text-muted-foreground'}`
             : `text-sm font-medium transition-colors hover:text-primary ${pathname === href ? 'text-primary' : 'text-muted-foreground'}`
          )}
        >
          {isMobile && <Icon className="h-5 w-5" />}
          {label}
        </Link>
     );

    return isMobile ? <SheetClose asChild>{Component}</SheetClose> : Component;
  }
  
  if (!isMounted) {
    return <FullScreenLoader />;
  }

  return (
    <div className="min-h-screen bg-background">
      {isLoading && <FullScreenLoader />}
      <header className="sticky top-0 z-30 border-b bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/home" onClick={(e) => handleLinkClick(e, '/home')} className="flex items-center gap-2">
                <HeartPulse className="h-7 w-7 text-primary" />
                <span className="text-xl font-bold text-foreground font-headline">WellTrackU</span>
              </Link>
              <nav className="hidden lg:flex items-center gap-4 ml-6">
                {navItems.map((item) => (
                  <NavLink key={item.href} href={item.href} label={item.label} icon={item.icon} />
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Toggle theme</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setTheme("light")}>
                    Light
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("dark")}>
                    Dark
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("system")}>
                    System
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button variant="ghost" className="hidden md:inline-flex" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
              <div className="lg:hidden">
                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="icon">
                      <Menu className="h-5 w-5" />
                      <span className="sr-only">Open menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right">
                    <SheetHeader>
                      <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
                    </SheetHeader>
                    <nav className="flex flex-col gap-6 mt-8">
                       {navItems.map((item) => (
                          <NavLink key={item.href} {...item} isMobile={true}/>
                      ))}
                    </nav>
                    <div className="absolute bottom-6 left-6 right-6">
                      <Button variant="outline" className="w-full" onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
