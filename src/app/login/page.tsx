
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { HeartPulse } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { useEffect } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import { defaultAdmins, defaultCounselors, defaultStudents } from '@/lib/users';

const formSchema = z.object({
  idOrEmail: z.string().min(1, { message: 'This field is required.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
  role: z.enum(['student', 'counselor', 'admin'], { required_error: 'Please select a role.' }),
});

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading } = useAuth();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      idOrEmail: '',
      password: '',
      role: 'student',
    },
  });

  useEffect(() => {
    if (!loading && user) {
       if (localStorage.getItem('userRole') === 'admin') {
         router.push('/admin/dashboard');
       } else if (localStorage.getItem('userRole') === 'counselor') {
        router.push('/counselor/dashboard');
      } else {
        router.push('/home');
      }
    }
  }, [user, loading, router]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (typeof window === 'undefined') return;

    const { idOrEmail, password, role } = values;

    let foundUser = false;
    let redirectPath = '';
    let userRole = '';
    let successMessage = '';

    if (role === 'admin') {
      const isAdmin = defaultAdmins.some(a => a.id === idOrEmail && a.password === password);
      if (isAdmin) {
        foundUser = true;
        redirectPath = '/admin/dashboard';
        userRole = 'admin';
        successMessage = 'Admin Login Successful';
      }
    } else if (role === 'counselor') {
      const isCounselor = defaultCounselors.some(c => c.id === idOrEmail && c.password === password);
       if (isCounselor) {
        foundUser = true;
        redirectPath = '/counselor/dashboard';
        userRole = 'counselor';
        successMessage = 'Counselor Login Successful';
      }
    } else { // Student login
      const isStudent = defaultStudents.some(s => s.email === idOrEmail && s.password === password);
      if (isStudent) {
        foundUser = true;
        redirectPath = '/home';
        userRole = 'student';
        successMessage = 'Student Login Successful';
      }
    }

    if(foundUser) {
        localStorage.setItem('userRole', userRole);
        localStorage.setItem('isDemoUser', 'true');
        localStorage.setItem('demoUserEmail', idOrEmail);
        toast({
          title: successMessage,
          description: "Welcome back!",
        });
        window.location.href = redirectPath;
    } else {
        toast({
            title: "Login Failed",
            description: "Invalid credentials. Please check your ID/Email and password.",
            variant: "destructive",
        });
    }
  }
  
  if (loading || user) {
    return (
       <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <HeartPulse className="h-16 w-16 text-primary animate-pulse" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  const selectedRole = form.watch('role');

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <Link href="/" className="flex justify-center items-center gap-2 text-foreground">
            <HeartPulse className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold font-headline">WellTrackU</h1>
          </Link>
          <div className="space-y-1">
            <CardTitle className="text-2xl">Welcome Back</CardTitle>
            <CardDescription>Enter your credentials to access your account</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>I am a...</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="grid grid-cols-3 gap-4"
                        >
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="student" id="student" />
                            </FormControl>
                            <Label htmlFor="student" className="font-normal">
                              Student
                            </Label>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="counselor" id="counselor" />
                            </FormControl>
                            <Label htmlFor="counselor" className="font-normal">
                              Counselor
                            </Label>
                          </FormItem>
                           <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="admin" id="admin" />
                            </FormControl>
                            <Label htmlFor="admin" className="font-normal">
                              Admin
                            </Label>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="idOrEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{selectedRole === 'student' ? 'Email' : 'ID'}</FormLabel>
                      <FormControl>
                        <Input placeholder={selectedRole === 'student' ? 'student@example.com' : 'Your ID'} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? 'Logging in...' : 'Login'}
                </Button>
              </form>
            </Form>
        </CardContent>
      </Card>
    </div>
  );
}
