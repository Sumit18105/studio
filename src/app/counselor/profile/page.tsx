
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function CounselorProfilePage() {
    const { toast } = useToast();
    const { user } = useAuth();
    // Default name can be hardcoded or derived
    const [name, setName] = useState(user?.email || 'Dr. Emily Carter');

    const handleSaveChanges = () => {
        // In a real app, this would save to a database.
        // For the prototype, we can show a toast confirmation.
        toast({
            title: "Profile Updated",
            description: "Your information has been saved successfully for this session.",
        });
    };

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
                        <Label htmlFor="email">Counselor ID</Label>
                        <Input id="email" type="email" value={user?.email || ''} disabled />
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
                        defaultValue="A licensed professional counselor with over 10 years of experience working with university students. Specializes in helping students navigate academic stress, anxiety, and life transitions."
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

    