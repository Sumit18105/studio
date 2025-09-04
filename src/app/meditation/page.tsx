
'use client';

import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const meditationSounds = [
    {
        title: "Om Chanting",
        description: "Chanting \"Om\" can help reduce stress, improve concentration, and create a sense of peace. While this is a video, you can listen for an audio-only experience.",
        videoSrc: "https://www.youtube.com/embed/ijfLsKg8jFY"
    },
    {
        title: "Indian Traditional Music for Mind Relaxing",
        description: "Soothing traditional Indian music to help relax your mind and body.",
        videoSrc: "https://www.youtube.com/embed/ljjoYJYouGo"
    },
    {
        title: "Healing Ragas - Sitar & Tabla",
        description: "A beautiful classical instrumental fusion featuring the Sitar and Tabla to aid in healing and relaxation.",
        videoSrc: "https://www.youtube.com/embed/TXSb_OIMNQg"
    },
    {
        title: "Indian Traditional Sitar Music",
        description: "Enjoy the calming sounds of the sitar for mind relaxation and mental freshness.",
        videoSrc: "https://www.youtube.com/embed/IGOhME0xSUU"
    },
    {
        title: "Morning Meditation Ragas On Sitar",
        description: "Peaceful music for relaxation by B. Sivaramakrishna Rao to start your day.",
        videoSrc: "https://www.youtube.com/embed/pG9HcnkXIB0"
    },
    {
        title: "Hang Drum + Tabla",
        description: "Pure positive energy meditation music for yoga and relaxation.",
        videoSrc: "https://www.youtube.com/embed/hXdmYhb8oFs"
    },
    {
        title: "Meditative Flute Music",
        description: "Relaxing and calming music from Krishna's flute (Madhyamavathi raga).",
        videoSrc: "https://www.youtube.com/embed/ATpdRfzNHHs"
    },
    {
        title: "Indian Classical Tabla and Sitar Music",
        description: "Positive Energy Beats for Relaxation",
        videoSrc: "https://www.youtube.com/embed/v4WgU-LAp-0"
    }
]

export default function MeditationPage() {
  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-headline">Meditative Sounds</h1>
            <p className="text-lg text-muted-foreground mt-2">Find a quiet space, put on your headphones, and relax.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {meditationSounds.map((sound, index) => (
                 <Card key={index} className="overflow-hidden shadow-md flex flex-col">
                    <CardHeader>
                        <CardTitle className="text-xl">{sound.title}</CardTitle>
                        <CardDescription className="text-sm">{sound.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow flex flex-col justify-end">
                       <div className="w-full">
                        <iframe
                            src={sound.videoSrc}
                            title={sound.title}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-24 rounded-lg"
                        ></iframe>
                      </div>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </AppLayout>
  );
}
