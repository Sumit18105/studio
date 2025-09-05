
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Info, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"


type Appointment = {
  id: number;
  date: string;
  time: string;
  counselor: string;
  studentName: string; 
  studentEmail: string;
};

export default function CounselorDashboardPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== 'undefined') {
        const storedAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        setAppointments(storedAppointments);

        const storedStudents = JSON.parse(localStorage.getItem('students') || '[]');
        setStudents(storedStudents);
    }
  }, []);

  if (!isMounted) {
    return <div>Loading appointments...</div>;
  }

  const upcomingAppointments = appointments.filter(app => new Date(app.date) >= new Date(new Date().setHours(0,0,0,0)));
  
  // Create a unique set of students from upcoming appointments
  const upcomingStudents = new Set(upcomingAppointments.map(a => a.studentEmail));

  return (
    <div>
        <h1 className="text-3xl font-bold font-headline mb-6">Dashboard</h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Upcoming Appointments
                    </CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{upcomingAppointments.length}</div>
                    <p className="text-xs text-muted-foreground">
                        Total upcoming sessions
                    </p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Active Students
                    </CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{upcomingStudents.size}</div>
                    <p className="text-xs text-muted-foreground">
                       Students with appointments
                    </p>
                </CardContent>
            </Card>
        </div>
        
        <Card className="mt-8">
            <CardHeader>
                <CardTitle>Upcoming Sessions</CardTitle>
                <CardDescription>A list of your scheduled appointments for the coming days.</CardDescription>
            </CardHeader>
            <CardContent>
                 {upcomingAppointments.length > 0 ? (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Student</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Time</TableHead>
                                <TableHead className='text-right'>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                        {upcomingAppointments.sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()).map(app => (
                            <TableRow key={app.id}>
                                <TableCell>
                                    <div className="font-medium">{app.studentName}</div>
                                    <div className="text-sm text-muted-foreground">{app.studentEmail}</div>
                                </TableCell>
                                <TableCell>{app.date}</TableCell>
                                <TableCell>{app.time}</TableCell>
                                <TableCell className='text-right'>
                                    <Badge>Upcoming</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                        </TableBody>
                    </Table>
                 ) : (
                    <div className="text-center py-12">
                         <Info className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                         <h3 className="text-xl font-semibold">No Upcoming Appointments</h3>
                         <p className="text-muted-foreground mt-2">You currently have no scheduled sessions.</p>
                    </div>
                 )}
            </CardContent>
        </Card>
    </div>
  );
}
