'use client';

import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wind, PlayCircle } from 'lucide-react';

const meditations = [
  {
    title: "5-Minute Breathing Meditation",
    description: "A short session to center yourself and find calm.",
    duration: "5 min",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  },
  {
    title: "10-Minute Body Scan",
    description: "Release tension throughout your body, from head to toe.",
    duration: "10 min",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
  },
  {
    title: "15-Minute Gratitude Meditation",
    description: "Cultivate a sense of appreciation and positivity.",
    duration: "15 min",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
  },
  {
    title: "20-Minute Mindful Awareness",
    description: "Observe your thoughts without judgment and find inner peace.",
    duration: "20 min",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
  }
];

export default function MeditationPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-headline">Guided Meditations</h1>
            <p className="text-lg text-muted-foreground mt-2">Find a quiet space, get comfortable, and press play.</p>
        </div>

        <div className="space-y-6">
          {meditations.map((meditation, index) => (
            <Card key={index} className="shadow-md">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <PlayCircle className="h-6 w-6 text-primary" />
                                {meditation.title}
                            </CardTitle>
                            <CardDescription className="mt-1">{meditation.description}</CardDescription>
                        </div>
                        <span className="text-sm font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md">{meditation.duration}</span>
                    </div>
                </CardHeader>
                <CardContent>
                    <audio controls className="w-full">
                    <source src={meditation.audioSrc} type="audio/mpeg" />
                    Your browser does not support the audio element.
                    </audio>
                </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
