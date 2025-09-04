'use client';

import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function MeditationPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-headline">Meditative Sounds</h1>
            <p className="text-lg text-muted-foreground mt-2">Find a quiet space, get comfortable, and press play.</p>
        </div>

        <Card className="overflow-hidden shadow-md hover:shadow-lg transition-shadow">
          <div className="relative aspect-video w-full">
            <iframe
                src="https://www.youtube.com/embed/ijfLsKg8jFY"
                title="Solfeggio Frequency"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full"
            ></iframe>
          </div>
          <CardHeader>
            <CardTitle>Healing Solfeggio Frequency</CardTitle>
            <CardDescription>Listen to this calming frequency for relaxation and meditation. You can listen with your screen off.</CardDescription>
          </CardHeader>
        </Card>

      </div>
    </AppLayout>
  );
}
