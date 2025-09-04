import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, MessageSquare, CalendarPlus, ClipboardList, Gamepad2, BrainCircuit, Waves, Wind, Droplets, Bot } from 'lucide-react';
import Image from 'next/image';

const AnimatedBotIcon = () => (
  <div className="relative w-6 h-6">
    <div className="absolute top-0 w-6 h-6 bg-blue-300 rounded-full animate-pulse" />
    <Bot className="w-6 h-6 text-blue-800 z-10 absolute" />
  </div>
);


export default function HomePage() {
  return (
    <AppLayout>
      <div className="space-y-8">
        <section className="relative py-16 md:py-20 bg-primary/10 rounded-lg">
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
                  Welcome Back!
                </h2>
                <p className="text-lg text-muted-foreground">
                  We're here to support you. Your journey to a healthier mind starts here. Explore the tools and resources available to you.
                </p>
                <div className="flex gap-4 justify-center md:justify-start">
                  <Button asChild size="lg">
                    <Link href="/chat">Start a Chat</Link>
                  </Button>
                   <Button asChild size="lg" variant="outline">
                    <Link href="/book-appointment">Book a Session</Link>
                  </Button>
                </div>
              </div>
              <div className="relative hidden md:flex justify-center items-center">
                <Image
                  src="https://picsum.photos/800/600"
                  alt="A person in a calm, thoughtful setting, representing mental wellness."
                  data-ai-hint="calm person"
                  width={600}
                  height={400}
                  className="rounded-xl shadow-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold font-headline">Explore Your Wellness Hub</h1>
          <p className="mt-2 text-lg text-muted-foreground">We're here to support you. What would you like to do today?</p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <Card className="flex flex-col hover:shadow-lg transition-shadow hover:border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AnimatedBotIcon />
                AI-Guided Chat
              </CardTitle>
              <CardDescription>Talk through your thoughts and feelings with our supportive AI chatbot. It's confidential and available 24/7.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Button asChild className="w-full">
                <Link href="/chat">Start Chat <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="flex flex-col hover:shadow-lg transition-shadow hover:border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarPlus className="h-6 w-6 text-primary" />
                Book a Session
              </CardTitle>
              <CardDescription>Schedule a confidential appointment with a professional university counselor at your convenience.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Button asChild className="w-full" variant="outline">
                <Link href="/book-appointment">Find a Time <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="flex flex-col hover:shadow-lg transition-shadow hover:border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                 <ClipboardList className="h-6 w-6 text-primary" />
                My Appointments
              </CardTitle>
              <CardDescription>View and manage your upcoming confidential appointments with our counseling team.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Button asChild className="w-full" variant="outline">
                <Link href="/my-appointments">View Appointments <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="flex flex-col hover:shadow-lg transition-shadow hover:border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gamepad2 className="h-6 w-6 text-primary" />
                Mindful Games
              </CardTitle>
              <CardDescription>Engage in a fun memory game to relax and sharpen your focus.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Button asChild className="w-full" variant="outline">
                <Link href="/games">Play Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="flex flex-col hover:shadow-lg transition-shadow hover:border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BrainCircuit className="h-6 w-6 text-primary" />
                Wellness Quiz
              </CardTitle>
              <CardDescription>Check in with yourself and learn more about your current state of well-being.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Button asChild className="w-full" variant="outline">
                <Link href="/quiz">Take the Quiz <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="flex flex-col hover:shadow-lg transition-shadow hover:border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Waves className="h-6 w-6 text-primary" />
                Binaural Beats
              </CardTitle>
              <CardDescription>Listen to specially designed audio to promote relaxation, focus, or sleep.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Button asChild className="w-full" variant="outline">
                <Link href="/binaural-beats">Start Listening <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>
          
          <Card className="flex flex-col hover:shadow-lg transition-shadow hover:border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wind className="h-6 w-6 text-primary" />
                Meditation
              </CardTitle>
              <CardDescription>Follow guided meditations to calm your mind and reduce stress.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Button asChild className="w-full" variant="outline">
                <Link href="/meditation">Find Your Calm <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="flex flex-col hover:shadow-lg transition-shadow hover:border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Droplets className="h-6 w-6 text-primary" />
                Yoga & Stretching
              </CardTitle>
              <CardDescription>Gentle yoga and stretching exercises to release tension from your body.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Button asChild className="w-full" variant="outline">
                <Link href="/yoga">Begin Practice <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>

        </div>
      </div>
    </AppLayout>
  );
}
