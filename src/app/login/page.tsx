
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { HeartPulse, ShieldCheck } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { useEffect } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useAuth } from '@/context/AuthContext';

const formSchema = z.object({
  idOrEmail: z.string().min(1, { message: 'This field is required.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
  role: z.enum(['student', 'counselor'], { required_error: 'Please select a role.' }),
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

    // Admin Login
    if (role === 'counselor' && idOrEmail === 'Admin' && password === 'admin') {
      localStorage.setItem('userRole', 'admin');
      localStorage.setItem('isDemoUser', 'true');
      toast({
        title: "Admin Login Successful",
        description: "Redirecting to the admin dashboard.",
      });
      window.location.href = '/admin/dashboard';
      return;
    }


    if (role === 'counselor') {
        const counselors = JSON.parse(localStorage.getItem('counselors') || '[]');
        const foundCounselor = counselors.find((c: any) => c.id === idOrEmail && c.password === password);

        if (foundCounselor) {
            localStorage.setItem('userRole', 'counselor');
            localStorage.setItem('isDemoUser', 'true');
            toast({
              title: "Counselor Login Successful",
              description: "Welcome back!",
            });
            window.location.href = '/counselor/dashboard';
        } else {
            toast({
              title: "Login Failed",
              description: "Invalid Counselor ID or password.",
              variant: "destructive",
          });
        }
    } else { // Student login
        const students = JSON.parse(localStorage.getItem('students') || '[]');
        const foundStudent = students.find((s: any) => s.email === idOrEmail && s.password === password);

        if (foundStudent) {
            localStorage.setItem('userRole', 'student');
            localStorage.setItem('isDemoUser', 'true');
            localStorage.setItem('demoUserEmail', idOrEmail);
            toast({
                title: "Student Login Successful",
                description: "Welcome back!",
            });
            window.location.href = '/home';
        } else {
            toast({
                title: "Login Failed",
                description: "Invalid email or password. Please sign up or check credentials provided by the admin.",
                variant: "destructive",
            });
        }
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
                          className="flex space-x-4"
                        >
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="student" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Student
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="counselor" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Counselor
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormDescription className="text-xs">
                          Counselor accounts are provided by the university.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="idOrEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{selectedRole === 'counselor' ? 'Counselor ID' : 'Email'}</FormLabel>
                      <FormControl>
                        <Input placeholder={selectedRole === 'counselor' ? 'Enter Counselor ID' : 'student@university.edu'} {...field} />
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
            <div className="mt-4 text-center text-sm">
              Don't have a student account?{' '}
              <Link href="/signup" className="underline text-primary hover:text-primary/80">
                Sign up
              </Link>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
