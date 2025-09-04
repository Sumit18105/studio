'use client';

import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Info } from 'lucide-react';

export default function BinauralBeatsPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-headline">Binaural Beats, Nature & Classical Sounds</h1>
            <p className="text-lg text-muted-foreground mt-2">Use headphones for the best experience.</p>
        </div>

        <Card className="text-center py-16 border-2 border-dashed">
            <CardContent className="flex flex-col items-center">
              <Info className="h-12 w-12 text-muted-foreground mb-4" />
              <h2 className="text-xl font-semibold">No Sounds Available</h2>
              <p className="text-muted-foreground mt-2 max-w-sm">There are currently no sounds on this page.</p>
            </CardContent>
          </Card>

         <Card className="mt-8 bg-muted/50">
            <CardHeader>
                <CardTitle>How can these sounds help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
                <p><strong className="text-foreground">Binaural beats</strong> are an auditory illusion created when you hear two different tones in each ear. Your brain perceives a third tone that can help guide your mind into various states, like focus or deep sleep.</p>
                <p><strong className="text-foreground">Nature sounds</strong> provide a calming auditory background that can reduce stress, improve mood, and enhance focus by masking distracting noises.</p>
                <p><strong className="text-foreground">Classical instruments</strong>, with their rich harmonies and melodies, can evoke feelings of peace and tranquility, helping to lower heart rate and reduce mental fatigue.</p>
            </CardContent>
         </Card>
      </div>
    </AppLayout>
  );
}
