'use client';

import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Waves, Play, Pause, Headphones } from 'lucide-react';

const beats = [
  {
    title: "Focus & Concentration",
    description: "Beta waves (14-30 Hz) to enhance focus and alertness.",
    // Placeholder audio
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    title: "Relaxation & Calm",
    description: "Alpha waves (8-13 Hz) for a calm, peaceful state of mind.",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    title: "Deep Sleep & Meditation",
    description: "Delta waves (1-4 Hz) to promote deep, restorative sleep.",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
   {
    title: "Creative Flow",
    description: "Theta waves (4-8 Hz) to boost creativity and insight.",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  }
];

export default function BinauralBeatsPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-headline">Binaural Beats</h1>
            <p className="text-lg text-muted-foreground mt-2">Use headphones for the best experience.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {beats.map((beat, index) => (
            <Card key={index} className="shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Headphones className="h-6 w-6 text-primary" />
                  {beat.title}
                </CardTitle>
                <CardDescription>{beat.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <audio controls className="w-full">
                  <source src={beat.audioSrc} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              </CardContent>
            </Card>
          ))}
        </div>
         <Card className="mt-8 bg-muted/50">
            <CardHeader>
                <CardTitle>What are Binaural Beats?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
                <p>Binaural beats are an auditory illusion created when you hear two different tones of slightly different frequencies in each ear.</p>
                <p>Your brain perceives a third tone, the difference between the two frequencies. This can help guide your mind into various states, like focus, relaxation, or deep sleep.</p>
            </CardContent>
         </Card>
      </div>
    </AppLayout>
  );
}
