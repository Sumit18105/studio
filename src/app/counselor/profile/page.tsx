
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';

export default function CounselorProfilePage() {
    const { toast } = useToast();
    const [name, setName] = useState('Dr. Emily Carter');
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        if (typeof window !== 'undefined') {
            const storedName = localStorage.getItem('counselorName');
            if (storedName) {
                setName(storedName);
            }
        }
    }, []);

    const handleSaveChanges = () => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('counselorName', name);
        }
        toast({
            title: "Profile Updated",
            description: "Your information has been saved successfully.",
        });
    };

    if (!isMounted) {
        return <div>Loading...</div>; // Or a proper skeleton loader
    }

  return (
    <div>
        <h1 className="text-3xl font-bold font-headline mb-6">Profile</h1>
        <Card>
            <CardHeader>
                <CardTitle>Your Information</CardTitle>
                <CardDescription>View and update your professional profile. This information is not visible to students.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" defaultValue="emily.carter@university.edu" />
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="specialization">Specialization</Label>
                    <Input id="specialization" defaultValue="Cognitive Behavioral Therapy, Student Stress Management" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="bio">Biography</Label>
                    <Textarea
                        id="bio"
                        placeholder="A brief bio..."
                        defaultValue="Dr. Emily Carter is a licensed professional counselor with over 10 years of experience working with university students. She specializes in helping students navigate academic stress, anxiety, and life transitions."
                        className="min-h-[120px]"
                    />
                </div>
            </CardContent>
            <CardFooter className="border-t pt-6">
                 <Button onClick={handleSaveChanges}>Save Changes</Button>
            </CardFooter>
        </Card>
    </div>
  );
}
