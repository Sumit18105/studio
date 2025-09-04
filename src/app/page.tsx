import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { HeartPulse } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <HeartPulse className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-foreground font-headline">WellTrackU</h1>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="ghost">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </header>
      <main className="flex-grow flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-headline font-bold tracking-tight text-foreground">
                Your Personal Path to Mental Wellness
              </h2>
              <p className="text-lg text-muted-foreground">
                WellTrackU is a confidential space for students to find support, guidance, and resources for their mental well-being. Your journey to a healthier mind starts here.
              </p>
              <div className="flex gap-4">
                <Button asChild size="lg">
                  <Link href="/signup">Get Started Today</Link>
                </Button>
              </div>
            </div>
            <div className="relative flex justify-center items-center">
              <Image
                src="https://picsum.photos/800/600"
                alt="A person in a calm, thoughtful setting, representing mental wellness."
                data-ai-hint="calm person"
                width={600}
                height={500}
                className="rounded-xl shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground text-sm">
        <p>&copy; 2024 WellTrackU. All rights reserved.</p>
      </footer>
    </div>
  );
}
