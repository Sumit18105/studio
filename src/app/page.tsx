import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { HeartPulse, ShieldCheck, Users, BrainCircuit } from 'lucide-react';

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
      <main className="flex-grow">
        <section className="relative py-20 md:py-32 bg-primary/10">
           <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20"
          >
            <div className="blur-[106px] h-56 bg-gradient-to-br from-primary to-purple-400 dark:from-blue-700"></div>
            <div className="blur-[106px] h-32 bg-gradient-to-r from-cyan-400 to-sky-300 dark:to-indigo-600"></div>
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-center md:text-left">
                <h2 className="text-4xl md:text-5xl font-headline font-bold tracking-tight text-foreground">
                  Your Personal Path to Mental Wellness
                </h2>
                <p className="text-lg text-muted-foreground">
                  WellTrackU is a confidential space for students to find support, guidance, and resources for their mental well-being. Your journey to a healthier mind starts here.
                </p>
                <div className="flex gap-4 justify-center md:justify-start">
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
        </section>
        
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-12">
              <h3 className="text-3xl md:text-4xl font-headline font-bold">Why WellTrackU?</h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                We provide a holistic set of tools designed to support your mental and emotional well-being as a student.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 border rounded-lg bg-card shadow-sm">
                <div className="mb-4 inline-block p-4 bg-primary/10 rounded-full">
                  <ShieldCheck className="h-8 w-8 text-primary"/>
                </div>
                <h4 className="text-xl font-bold mb-2">Confidential & Secure</h4>
                <p className="text-muted-foreground">Your privacy is our priority. Talk openly and access resources in a safe, judgment-free environment.</p>
              </div>
              <div className="text-center p-6 border rounded-lg bg-card shadow-sm">
                 <div className="mb-4 inline-block p-4 bg-primary/10 rounded-full">
                  <Users className="h-8 w-8 text-primary"/>
                </div>
                <h4 className="text-xl font-bold mb-2">Student-Focused</h4>
                <p className="text-muted-foreground">Tools and resources tailored to the unique challenges and pressures faced by university students.</p>
              </div>
              <div className="text-center p-6 border rounded-lg bg-card shadow-sm">
                 <div className="mb-4 inline-block p-4 bg-primary/10 rounded-full">
                  <BrainCircuit className="h-8 w-8 text-primary"/>
                </div>
                <h4 className="text-xl font-bold mb-2">Holistic Wellness</h4>
                <p className="text-muted-foreground">From AI chat and professional counseling to mindfulness games and relaxation exercises.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground text-sm">
        <p>&copy; 2024 WellTrackU. All rights reserved.</p>
      </footer>
    </div>
  );
}
