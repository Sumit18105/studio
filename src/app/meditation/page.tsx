'use client';

import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Music } from 'lucide-react';

const meditations = [
  {
    title: "Soothing Sitar",
    description: "Let the resonant strings of the sitar bring you to a state of peace.",
    duration: "15 min",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3"
  },
  {
    title: "Calming Veena",
    description: "The melodious tunes of the veena to calm your thoughts.",
    duration: "15 min",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3"
  },
  {
    title: "Harmonious Harmonium",
    description: "Find harmony within with the gentle sounds of the harmonium.",
    duration: "15 min",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3"
  },
  {
    title: "OM Chanting Meditation",
    description: "Resonate with the primordial sound of the universe.",
    duration: "15 min",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3"
  },
  {
    title: "Relaxing Piano",
    description: "Gentle piano melodies to calm your mind.",
    duration: "3 min",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  }
];

export default function MeditationPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-headline">Meditative Sounds</h1>
            <p className="text-lg text-muted-foreground mt-2">Find a quiet space, get comfortable, and press play.</p>
        </div>

        <div className="space-y-6">
          {meditations.map((meditation, index) => (
            <Card key={index} className="shadow-md">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <Music className="h-6 w-6 text-primary" />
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
