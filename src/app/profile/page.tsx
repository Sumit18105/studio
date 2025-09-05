
'use client';

import { useState, useEffect } from 'react';
import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/AuthContext';

export default function StudentProfilePage() {
    const { toast } = useToast();
    const { user } = useAuth();
    const [isMounted, setIsMounted] = useState(false);
    const [profile, setProfile] = useState({
        name: '',
        branch: '',
        rollNo: ''
    });

    const getProfileKey = () => user?.email ? `studentProfile_${user.email}` : null;

    useEffect(() => {
        setIsMounted(true);
        const profileKey = getProfileKey();
        if (typeof window !== 'undefined' && profileKey) {
            const storedProfile = localStorage.getItem(profileKey);
            if (storedProfile) {
                setProfile(JSON.parse(storedProfile));
            }
        }
    }, [user]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setProfile(prev => ({...prev, [id]: value}));
    }

    const handleSaveChanges = () => {
        const profileKey = getProfileKey();
        if (typeof window !== 'undefined' && profileKey) {
            localStorage.setItem(profileKey, JSON.stringify(profile));
            toast({
                title: "Profile Updated",
                description: "Your information has been saved successfully.",
            });
        } else {
             toast({
                title: "Error",
                description: "Could not save profile. Please try again.",
                variant: 'destructive'
            });
        }
    };

    if (!isMounted) {
        return <AppLayout><div>Loading...</div></AppLayout>; 
    }

  return (
    <AppLayout>
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold font-headline mb-6">My Profile</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Your Information</CardTitle>
                    <CardDescription>Keep your personal details up to date.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" value={profile.name} onChange={handleInputChange} placeholder="e.g., John Doe" />
                    </div>
                     <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="branch">Branch</Label>
                            <Input id="branch" value={profile.branch} onChange={handleInputChange} placeholder="e.g., Computer Science" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="rollNo">Roll No.</Label>
                            <Input id="rollNo" value={profile.rollNo} onChange={handleInputChange} placeholder="e.g., CS-12345" />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" value={user?.email || ''} disabled />
                        <p className="text-xs text-muted-foreground">Your email address is used for login and cannot be changed.</p>
                    </div>
                </CardContent>
                <CardFooter className="border-t pt-6">
                    <Button onClick={handleSaveChanges}>Save Changes</Button>
                </CardFooter>
            </Card>
        </div>
    </AppLayout>
  );
}
