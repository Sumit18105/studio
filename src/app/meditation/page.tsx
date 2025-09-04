'use client';

import AppLayout from '@/components/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Info } from 'lucide-react';

export default function MeditationPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-headline">Meditative Sounds</h1>
            <p className="text-lg text-muted-foreground mt-2">Find a quiet space, get comfortable, and press play.</p>
        </div>

        <Card className="text-center py-16 border-2 border-dashed">
          <CardContent className="flex flex-col items-center">
            <Info className="h-12 w-12 text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold">No Meditations Available</h2>
            <p className="text-muted-foreground mt-2 max-w-sm">There are currently no meditation sounds on this page.</p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
