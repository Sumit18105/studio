
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from "@/hooks/use-toast";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, FilePen } from 'lucide-react';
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';

const adminSchema = z.object({
  id: z.string().min(1, "ID is required."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

const counselorSchema = z.object({
  id: z.string().min(1, "ID is required."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

const studentSchema = z.object({
  email: z.string().email("Invalid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

const bulkAddSchema = z.object({
  csvData: z.string().min(1, "CSV data is required."),
});

type User = z.infer<typeof adminSchema> | z.infer<typeof counselorSchema> | z.infer<typeof studentSchema>;

export default function AdminDashboardPage() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [admins, setAdmins] = useState<z.infer<typeof adminSchema>[]>([]);
  const [counselors, setCounselors] = useState<z.infer<typeof counselorSchema>[]>([]);
  const [students, setStudents] = useState<z.infer<typeof studentSchema>[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const adminForm = useForm<z.infer<typeof adminSchema>>({
    resolver: zodResolver(adminSchema),
    defaultValues: { id: "", password: "" },
  });

  const counselorForm = useForm<z.infer<typeof counselorSchema>>({
    resolver: zodResolver(counselorSchema),
    defaultValues: { id: "", password: "" },
  });

  const studentForm = useForm<z.infer<typeof studentSchema>>({
    resolver: zodResolver(studentSchema),
    defaultValues: { email: "", password: "" },
  });

  const bulkAddForm = useForm<z.infer<typeof bulkAddSchema>>({
    resolver: zodResolver(bulkAddSchema),
    defaultValues: { csvData: "" },
  });
  
  // Load data from localStorage on mount
  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== 'undefined') {
      const storedAdmins = JSON.parse(localStorage.getItem('admins') || '[]');
      if (storedAdmins.length === 0) {
        const defaultAdmin = [{ id: 'Admin', password: 'admin' }];
        localStorage.setItem('admins', JSON.stringify(defaultAdmin));
        setAdmins(defaultAdmin);
      } else {
        setAdmins(storedAdmins);
      }
      setCounselors(JSON.parse(localStorage.getItem('counselors') || '[]'));
      setStudents(JSON.parse(localStorage.getItem('students') || '[]'));
    }
  }, []);

  // Persist data to localStorage when it changes
  useEffect(() => { if (isMounted) localStorage.setItem('admins', JSON.stringify(admins)); }, [admins, isMounted]);
  useEffect(() => { if (isMounted) localStorage.setItem('counselors', JSON.stringify(counselors));}, [counselors, isMounted]);
  useEffect(() => { if (isMounted) localStorage.setItem('students', JSON.stringify(students)); }, [students, isMounted]);

  const onAddAdmin = (data: z.infer<typeof adminSchema>) => {
    if (admins.length >= 10) {
      toast({ title: "Error", description: "Maximum of 10 admins reached.", variant: "destructive" });
      return;
    }
    if (admins.some(a => a.id === data.id)) {
      toast({ title: "Error", description: "An admin with this ID already exists.", variant: "destructive" });
      return;
    }
    setAdmins(prev => [...prev, data]);
    toast({ title: "Success", description: "Admin added successfully." });
    adminForm.reset();
  };
  
  const onAddCounselor = (data: z.infer<typeof counselorSchema>) => {
    if (counselors.some(c => c.id === data.id)) {
      toast({ title: "Error", description: "A counselor with this ID already exists.", variant: "destructive" });
      return;
    }
    setCounselors(prev => [...prev, data]);
    toast({ title: "Success", description: "Counselor added successfully." });
    counselorForm.reset();
  };

  const onAddStudent = (data: z.infer<typeof studentSchema>) => {
    if (students.some(s => s.email === data.email)) {
      toast({ title: "Error", description: "A student with this email already exists.", variant: "destructive" });
      return;
    }
    setStudents(prev => [...prev, data]);
    toast({ title: "Success", description: "Student added successfully." });
    studentForm.reset();
  };

  const onBulkAddStudents = (data: z.infer<typeof bulkAddSchema>) => {
    const lines = data.csvData.trim().split('\n');
    let addedCount = 0;
    let duplicateCount = 0;

    const newStudents: z.infer<typeof studentSchema>[] = [];
    
    lines.forEach(line => {
      const [email, password] = line.split(',').map(s => s.trim());
      if (email && password) {
        const studentData = { email, password };
        const validation = studentSchema.safeParse(studentData);
        if (validation.success) {
          if (!students.some(s => s.email === email) && !newStudents.some(s => s.email === email)) {
            newStudents.push(studentData);
            addedCount++;
          } else {
            duplicateCount++;
          }
        }
      }
    });

    setStudents(prev => [...prev, ...newStudents]);
    toast({
      title: "Bulk Add Complete",
      description: `${addedCount} students added. ${duplicateCount} duplicates or invalid entries were skipped.`,
    });
    bulkAddForm.reset();
  };

  const removeAdmin = (id: string) => {
    setAdmins(prev => prev.filter(a => a.id !== id));
    toast({ title: "Success", description: "Admin removed." });
  };
  
  const removeCounselor = (id: string) => {
    setCounselors(prev => prev.filter(c => c.id !== id));
    toast({ title: "Success", description: "Counselor removed." });
  };
  
  const removeStudent = (email: string) => {
    setStudents(prev => prev.filter(s => s.email !== email));
    toast({ title: "Success", description: "Student removed." });
  };

  const removeAllCounselors = () => setCounselors([]);
  const removeAllStudents = () => setStudents([]);

  const openEditDialog = (user: User) => {
    setEditingUser(user);
    setNewPassword("");
    setIsDialogOpen(true);
  }

  const handlePasswordChange = () => {
    if (!editingUser || newPassword.length < 6) {
      toast({
        title: "Error",
        description: "Password must be at least 6 characters long.",
        variant: "destructive",
      });
      return;
    }
    
    const userId = 'id' in editingUser ? editingUser.id : editingUser.email;
    
    // Check if we are editing an admin, counselor or student
    if (admins.some(a => a.id === userId)) {
        setAdmins(prev => prev.map(a => a.id === userId ? { ...a, password: newPassword } : a));
    } else if (counselors.some(c => c.id === userId)) {
      setCounselors(prev => prev.map(c => c.id === userId ? { ...c, password: newPassword } : c));
    } else {
      setStudents(prev => prev.map(s => s.email === userId ? { ...s, password: newPassword } : s));
    }

    toast({
      title: "Success",
      description: "Password updated successfully."
    });
    
    setIsDialogOpen(false);
    setEditingUser(null);
    setNewPassword("");
  }
  
  if (!isMounted) {
      return <div>Loading...</div>
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>

         <Card>
          <CardHeader>
            <CardTitle>Manage Admins</CardTitle>
            <CardDescription>Add or remove administrator accounts. Maximum of 10 admins.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...adminForm}>
              <form onSubmit={adminForm.handleSubmit(onAddAdmin)} className="space-y-4">
                <FormField control={adminForm.control} name="id" render={({ field }) => (
                  <FormItem><FormLabel>Admin ID</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={adminForm.control} name="password" render={({ field }) => (
                  <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button type="submit" disabled={admins.length >= 10}>Add Admin</Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="flex-col items-start">
             <h3 className="font-semibold mb-2">Provisioned Admins ({admins.length})</h3>
             {admins.length > 0 && (
                <div className="w-full mb-4">
                    <Table>
                        <TableHeader><TableRow><TableHead>ID</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
                        <TableBody>
                            {admins.map(a => (
                                <TableRow key={a.id}>
                                  <TableCell>{a.id}</TableCell>
                                  <TableCell className="text-right space-x-1">
                                      <Button variant="ghost" size="icon" onClick={() => openEditDialog(a)}><FilePen className="h-4 w-4" /></Button>
                                      <Button variant="ghost" size="icon" onClick={() => removeAdmin(a.id)} disabled={a.id === user?.email}><Trash2 className="h-4 w-4" /></Button>
                                  </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
             )}
          </CardFooter>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Counselor Management */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Manage Counselors</CardTitle>
                <CardDescription>Add or remove counselor accounts.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...counselorForm}>
                  <form onSubmit={counselorForm.handleSubmit(onAddCounselor)} className="space-y-4">
                    <FormField control={counselorForm.control} name="id" render={({ field }) => (
                      <FormItem><FormLabel>Counselor ID</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={counselorForm.control} name="password" render={({ field }) => (
                      <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <Button type="submit">Add Counselor</Button>
                  </form>
                </Form>
              </CardContent>
              <CardFooter className="flex-col items-start">
                <h3 className="font-semibold mb-2">Provisioned Counselors ({counselors.length})</h3>
                {counselors.length > 0 && (
                    <div className="w-full mb-4">
                        <Table>
                            <TableHeader><TableRow><TableHead>ID</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
                            <TableBody>
                                {counselors.map(c => (
                                    <TableRow key={c.id}>
                                      <TableCell>{c.id}</TableCell>
                                      <TableCell className="text-right space-x-1">
                                          <Button variant="ghost" size="icon" onClick={() => openEditDialog(c)}><FilePen className="h-4 w-4" /></Button>
                                          <Button variant="ghost" size="icon" onClick={() => removeCounselor(c.id)}><Trash2 className="h-4 w-4" /></Button>
                                      </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" disabled={counselors.length === 0}>Remove All Counselors</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>This will remove all counselor accounts.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={removeAllCounselors}>Confirm</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardFooter>
            </Card>
          </div>

          {/* Student Management */}
          <div className="space-y-8">
              <Card>
              <CardHeader>
                  <CardTitle>Manage Students</CardTitle>
                  <CardDescription>Add a single student account.</CardDescription>
              </CardHeader>
              <CardContent>
                  <Form {...studentForm}>
                  <form onSubmit={studentForm.handleSubmit(onAddStudent)} className="space-y-4">
                      <FormField control={studentForm.control} name="email" render={({ field }) => (
                      <FormItem><FormLabel>Student Email</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={studentForm.control} name="password" render={({ field }) => (
                      <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <Button type="submit">Add Student</Button>
                  </form>
                  </Form>
              </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Bulk Add Students</CardTitle>
                  <CardDescription>Paste CSV data to add multiple students. Each line should be: email,password</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...bulkAddForm}>
                    <form onSubmit={bulkAddForm.handleSubmit(onBulkAddStudents)} className="space-y-4">
                      <FormField control={bulkAddForm.control} name="csvData" render={({ field }) => (
                        <FormItem><FormLabel>Student Data</FormLabel><FormControl>
                          <Textarea placeholder="student1@example.com,pass1&#10;student2@example.com,pass2" {...field} rows={5} />
                        </FormControl><FormMessage /></FormItem>
                      )} />
                      <Button type="submit">Add from CSV</Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>

              <Card>
              <CardHeader>
                  <CardTitle>Provisioned Students ({students.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {students.length > 0 && (
                    <div className="w-full max-h-96 overflow-y-auto">
                        <Table>
                            <TableHeader><TableRow><TableHead>Email</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
                            <TableBody>
                                {students.map(s => (
                                    <TableRow key={s.email}>
                                      <TableCell>{s.email}</TableCell>
                                      <TableCell className="text-right space-x-1">
                                          <Button variant="ghost" size="icon" onClick={() => openEditDialog(s)}><FilePen className="h-4 w-4" /></Button>
                                          <Button variant="ghost" size="icon" onClick={() => removeStudent(s.email)}><Trash2 className="h-4 w-4" /></Button>
                                      </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
              </CardContent>
              <CardFooter>
                  <AlertDialog>
                  <AlertDialogTrigger asChild>
                      <Button variant="destructive" disabled={students.length === 0}>Remove All Students</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                      <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>This will remove all student accounts.</AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={removeAllStudents}>Confirm</AlertDialogAction>
                      </AlertDialogFooter>
                  </AlertDialogContent>
                  </AlertDialog>
              </CardFooter>
              </Card>
          </div>
        </div>
      </div>
      
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit User</DialogTitle>
          <DialogDescription>
            Change the password for the user below. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="idOrEmail" className="text-right">
              ID/Email
            </Label>
            <Input
              id="idOrEmail"
              value={editingUser ? ('id' in editingUser ? editingUser.id : editingUser.email) : ''}
              disabled
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="password" className="text-right">
              New Password
            </Label>
            <Input
              id="password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="col-span-3"
              placeholder="Min. 6 characters"
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancel
            </Button>
          </DialogClose>
          <Button type="button" onClick={handlePasswordChange}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
