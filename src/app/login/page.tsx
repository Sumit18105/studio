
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
import { HeartPulse } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { useEffect } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useAuth } from '@/context/AuthContext';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';

const formSchema = z.object({
  idOrEmail: z.string().min(1, { message: 'This field is required.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
  role: z.enum(['student', 'counselor'], { required_error: 'Please select a role.' }),
}).refine(data => {
    if (data.role === 'student') {
        return z.string().email({ message: 'Please enter a valid email.' }).safeParse(data.idOrEmail).success;
    }
    return true;
}, {
    message: 'Please enter a valid email for student role.',
    path: ['idOrEmail'],
});

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, role, loading } = useAuth();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      idOrEmail: '',
      password: '',
      role: 'student',
    },
  });
  
  const selectedRole = form.watch('role');

  useEffect(() => {
    if (!loading && user) {
      if (role === 'counselor') {
        router.push('/counselor/dashboard');
      } else {
        router.push('/home');
      }
    }
  }, [user, role, loading, router]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    // --- Temporary Workaround for Counselor Login ---
    if (values.role === 'counselor') {
      if (values.idOrEmail === 'UNI-COUNSELOR-24' && values.password === 'UNI@123') {
          if (typeof window !== 'undefined') {
              localStorage.setItem('userRole', 'counselor');
              localStorage.setItem('isDemoUser', 'true'); // Flag for demo session
          }
          toast({
              title: "Counselor Login Successful (Demo)",
              description: "You are logged in with a temporary account.",
          });
          window.location.href = '/counselor/dashboard';
      } else {
           toast({
              title: "Login Failed",
              description: "Invalid Counselor ID or password.",
              variant: "destructive",
          });
      }
      return; 
    }
    // --- End of Temporary Workaround ---

    // --- Temporary Workaround for Student Login ---
    if (values.role === 'student') {
        const storedUser = typeof window !== 'undefined' ? localStorage.getItem(`student_${values.idOrEmail}`) : null;
        if (storedUser) {
            const userData = JSON.parse(storedUser);
            if (userData.password === values.password) {
                 if (typeof window !== 'undefined') {
                    localStorage.setItem('userRole', 'student');
                    localStorage.setItem('isDemoUser', 'true');
                    localStorage.setItem('demoUserEmail', values.idOrEmail);
                }
                toast({
                    title: "Student Login Successful (Demo)",
                    description: "Welcome back!",
                });
                window.location.href = '/home';
            } else {
                 toast({
                    title: "Login Failed",
                    description: "Invalid email or password.",
                    variant: "destructive",
                });
            }
        } else {
             toast({
                title: "Login Failed",
                description: "No student account found with that email. Please sign up.",
                variant: "destructive",
            });
        }
        return;
    }
    // --- End of Temporary Workaround for Student Login ---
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
                      <Input placeholder={selectedRole === 'counselor' ? 'UNI-COUNSELOR-24' : 'student@university.edu'} {...field} />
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
