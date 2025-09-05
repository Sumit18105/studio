
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AppLayout from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Clock } from 'lucide-react';
import { addDays, isToday, set } from 'date-fns';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';

const availableTimes = [
  '09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
];

// In a real app, this would come from a database or API
const defaultCounselorName = 'Dr. Emily Carter';

export default function BookAppointmentPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [counselorName] = useState(defaultCounselorName);
  const router = useRouter();
  const { toast } = useToast();
  const { user } = useAuth();
  
  const isTimeSlotPast = (time: string) => {
    if (!date || !isToday(date)) {
      return false;
    }
    const [hour, minutePart] = time.split(':');
    const [minute, ampm] = minutePart.split(' ');
    let hourNumber = parseInt(hour, 10);

    if (ampm === 'PM' && hourNumber !== 12) {
      hourNumber += 12;
    }
    if (ampm === 'AM' && hourNumber === 12) {
      hourNumber = 0;
    }

    const timeSlotDate = set(date, { hours: hourNumber, minutes: parseInt(minute, 10), seconds: 0, milliseconds: 0 });
    return timeSlotDate < new Date();
  };


  const handleBooking = () => {
    if (!date || !selectedTime) {
      toast({
        title: "Incomplete Selection",
        description: "Please select a date and time for your appointment.",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Appointment Booked!",
      description: `Your confidential session with ${counselorName} is confirmed for ${date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at ${selectedTime}.`,
    });

    // Note: In a real app, this would be a database call.
    // For this prototype, we'll continue using localStorage but acknowledge its limitations.
    if (typeof window !== 'undefined') {
      const existingAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      const studentEmail = user?.email || 'student@example.com';
      const studentName = studentEmail.split('@')[0].replace(/\./g, ' ').replace(/(?:^|\s)\S/g, a => a.toUpperCase());

      const newAppointment = {
        id: Date.now(),
        date: date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        time: selectedTime,
        counselor: counselorName,
        studentEmail: studentEmail,
        studentName: studentName
      };
      localStorage.setItem('appointments', JSON.stringify([...existingAppointments, newAppointment]));
    }

    router.push('/my-appointments');
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <Card className="overflow-hidden">
          <CardHeader className="text-center bg-muted/50 p-4 md:p-6">
            <CardTitle className="text-2xl md:text-3xl font-bold font-headline">Book a Confidential Session</CardTitle>
            <CardDescription className="text-base md:text-lg">Select a date and time that works for you. All sessions are with a professional counselor.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 md:p-6 grid md:grid-cols-2 gap-6 md:gap-8 items-start">
            <div className="flex justify-center pt-2">
              <Calendar
                mode="single"
                selected={date}
                onSelect={(day) => {
                  setDate(day);
                  setSelectedTime(null);
                }}
                className="rounded-md border"
                disabled={(day) => day < new Date(new Date().setHours(0,0,0,0)) || day > addDays(new Date(), 30)}
              />
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Available Times for <span className="text-primary">{date ? date.toLocaleDateString() : '...'}</span></h3>
              {date ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {availableTimes.map(time => {
                    const isPast = isTimeSlotPast(time);
                    return (
                      <Button
                        key={time}
                        variant={selectedTime === time ? 'default' : 'outline'}
                        onClick={() => setSelectedTime(time)}
                        className={cn("w-full", isPast && "line-through text-muted-foreground")}
                        disabled={isPast}
                      >
                        {time}
                      </Button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-muted-foreground">Please select a date to see available times.</p>
              )}
              
              <Button onClick={handleBooking} disabled={!date || !selectedTime} className="w-full mt-4" size="lg">
                <Clock className="mr-2 h-4 w-4" /> Confirm & Book Appointment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

    