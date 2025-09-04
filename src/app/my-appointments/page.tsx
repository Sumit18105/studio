
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Calendar, Clock, UserCheck, Info } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type Appointment = {
  id: number;
  date: string;
  time: string;
  counselor: string;
};

const mockInitialAppointments: Appointment[] = [
  // This is a fallback if localStorage is empty
];


export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== 'undefined') {
        const storedAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        setAppointments(storedAppointments.length > 0 ? storedAppointments : mockInitialAppointments);
    }
  }, []);

  const handleCancel = (appointmentId: number) => {
    const updatedAppointments = appointments.filter(app => app.id !== appointmentId);
    setAppointments(updatedAppointments);
    if (typeof window !== 'undefined') {
        localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
    }
    toast({
      title: "Appointment Canceled",
      description: "Your appointment has been successfully canceled.",
    });
  };

  if (!isMounted) {
    return <AppLayout><div>Loading appointments...</div></AppLayout>;
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold font-headline mb-6">My Appointments</h1>
        {appointments.length > 0 ? (
          <div className="space-y-6">
            {appointments.map(app => (
              <Card key={app.id} className="shadow-md">
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl">Upcoming Session</CardTitle>
                  <CardDescription>Confidential session with a university counselor.</CardDescription>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-3">
                    <UserCheck className="h-5 w-5 text-primary flex-shrink-0" />
                    <div>
                      <span className="text-muted-foreground">With: </span>
                      <strong className="text-foreground block">{app.counselor}</strong>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-primary flex-shrink-0" />
                    <div>
                      <span className="text-muted-foreground">Date: </span>
                      <strong className="text-foreground block">{app.date}</strong>
                    </div>
                  </div>
                   <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                    <div>
                      <span className="text-muted-foreground">Time: </span>
                      <strong className="text-foreground block">{app.time}</strong>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/50 p-4 flex justify-end">
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive">Cancel Appointment</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently cancel your appointment session. The time slot will become available for other students.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Go Back</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleCancel(app.id)}>
                          Yes, Cancel Appointment
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12 md:py-16 border-2 border-dashed">
            <CardContent className="flex flex-col items-center">
              <Info className="h-12 w-12 text-muted-foreground mb-4" />
              <h2 className="text-xl font-semibold">No Upcoming Appointments</h2>
              <p className="text-muted-foreground mt-2 max-w-sm">You currently don't have any scheduled sessions. When you're ready, booking is just a click away.</p>
              <Button asChild className="mt-6">
                <Link href="/book-appointment">Book a Session</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}
