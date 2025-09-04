'use client';

import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Headphones, Bird, Waves, Sprout, Music } from 'lucide-react';

const binauralBeats = [
  {
    title: "Focus & Concentration",
    description: "Beta waves (14-30 Hz) to enhance focus and alertness.",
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

const natureSounds = [
    {
        title: "Gentle Ocean Waves",
        description: "Let the rhythmic sound of the waves wash away your stress.",
        icon: Waves,
        audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
    },
    {
        title: "Birds Chirping in Forest",
        description: "Connect with nature and lift your spirits with the sound of songbirds.",
        icon: Bird,
        audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
    },
    {
        title: "Calming Forest Rain",
        description: "Find peace and tranquility in the gentle pitter-patter of rain.",
        icon: Sprout,
        audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3"
    }
];

const classicalSounds = [
    {
        title: "Soothing Sitar",
        description: "Let the resonant strings of the sitar bring you to a state of peace.",
        icon: Music,
        audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3"
    },
    {
        title: "Calming Veena",
        description: "The melodious tunes of the veena to calm your thoughts.",
        icon: Music,
        audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3"
    },
    {
        title: "Harmonious Harmonium",
        description: "Find harmony within with the gentle sounds of the harmonium.",
        icon: Music,
        audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3"
    }
];

export default function BinauralBeatsPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-headline">Binaural Beats, Nature & Classical Sounds</h1>
            <p className="text-lg text-muted-foreground mt-2">Use headphones for the best experience.</p>
        </div>

        <section>
            <h2 className="text-2xl font-bold font-headline mb-4">Binaural Beats</h2>
            <div className="grid md:grid-cols-2 gap-6">
            {binauralBeats.map((beat, index) => (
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
        </section>

        <section className="mt-12">
            <h2 className="text-2xl font-bold font-headline mb-4">Nature Sounds</h2>
            <div className="grid md:grid-cols-2 gap-6">
            {natureSounds.map((sound, index) => (
                <Card key={index} className="shadow-md">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                    <sound.icon className="h-6 w-6 text-primary" />
                    {sound.title}
                    </CardTitle>
                    <CardDescription>{sound.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <audio controls className="w-full">
                    <source src={sound.audioSrc} type="audio/mpeg" />
                    Your browser does not support the audio element.
                    </audio>
                </CardContent>
                </Card>
            ))}
            </div>
        </section>

        <section className="mt-12">
            <h2 className="text-2xl font-bold font-headline mb-4">Classical Instruments</h2>
            <div className="grid md:grid-cols-2 gap-6">
            {classicalSounds.map((sound, index) => (
                <Card key={index} className="shadow-md">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                    <sound.icon className="h-6 w-6 text-primary" />
                    {sound.title}
                    </CardTitle>
                    <CardDescription>{sound.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <audio controls className="w-full">
                    <source src={sound.audioSrc} type="audio/mpeg" />
                    Your browser does not support the audio element.
                    </audio>
                </CardContent>
                </Card>
            ))}
            </div>
        </section>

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
