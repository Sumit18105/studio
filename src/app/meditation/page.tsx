
'use client';

import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function MeditationPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-headline">Meditative Sounds</h1>
            <p className="text-lg text-muted-foreground mt-2">Find a quiet space, put on your headphones, and relax.</p>
        </div>

        <Card className="overflow-hidden shadow-md">
            <CardHeader>
                <CardTitle>Guided Meditation for Positive Energy</CardTitle>
                <CardDescription>A 10-minute guided meditation to help you feel calm and centered. While this is a video, you can listen for an audio-only experience.</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="relative aspect-video w-full">
                <iframe
                    src="https://www.youtube.com/embed/ijfLsKg8jFY"
                    title="Guided Meditation for Positive Energy"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                ></iframe>
              </div>
            </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
