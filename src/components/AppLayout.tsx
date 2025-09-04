
'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { HeartPulse, LogOut, MessageSquare, CalendarDays, ClipboardList, Menu, Gamepad2, BrainCircuit, Waves, Wind, Droplets, Mic2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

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
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    // In a real app, call Firebase signOut
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/home" className="flex items-center gap-2">
                <HeartPulse className="h-7 w-7 text-primary" />
                <span className="text-xl font-bold text-foreground font-headline">WellTrackU</span>
              </Link>
              <nav className="hidden lg:flex items-center gap-4 ml-6">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-sm font-medium transition-colors hover:text-primary ${
                      pathname === item.href ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" className="hidden md:inline-flex" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
              <div className="lg:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="icon">
                      <Menu className="h-5 w-5" />
                      <span className="sr-only">Open menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right">
                    <SheetHeader>
                      <SheetTitle className={cn("sr-only")}>Mobile Navigation Menu</SheetTitle>
                    </SheetHeader>
                    <nav className="flex flex-col gap-6 mt-8">
                       {navItems.map((item) => (
                        <SheetClose asChild key={item.href}>
                          <Link
                            href={item.href}
                            className={`flex items-center gap-3 text-lg font-medium transition-colors hover:text-primary ${
                              pathname === item.href ? 'text-primary' : 'text-muted-foreground'
                            }`}
                          >
                            <item.icon className="h-5 w-5" />
                            {item.label}
                          </Link>
                        </SheetClose>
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
