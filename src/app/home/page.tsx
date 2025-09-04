import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, MessageSquare, CalendarPlus, ClipboardList } from 'lucide-react';

export default function HomePage() {
  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold font-headline">Welcome to Your Wellness Hub</h1>
          <p className="mt-2 text-lg text-muted-foreground">We're here to support you. What would you like to do today?</p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card className="flex flex-col hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-6 w-6 text-primary" />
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

          <Card className="flex flex-col hover:shadow-lg transition-shadow">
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

          <Card className="lg:col-span-1 md:col-span-2 flex flex-col hover:shadow-lg transition-shadow">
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
        </div>
      </div>
    </AppLayout>
  );
}
