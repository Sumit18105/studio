
'use client';

import { useState, useEffect } from 'react';
import AppLayout from '@/components/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Wind } from 'lucide-react';

const breathingCycle = [
  { text: 'Breathe In', duration: 4000, scale: 'scale-125', textClass: 'text-3xl' },
  { text: 'Hold', duration: 4000, scale: 'scale-125', textClass: 'text-3xl' },
  { text: 'Breathe Out', duration: 6000, scale: 'scale-100', textClass: 'text-2xl' },
];

export default function BreathingExercisePage() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase((prevPhase) => (prevPhase + 1) % breathingCycle.length);
    }, breathingCycle[phase].duration);

    return () => clearTimeout(timer);
  }, [phase]);

  const currentPhase = breathingCycle[phase];

  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <h1 className="text-3xl font-bold font-headline mb-4">Guided Breathing</h1>
        <p className="text-muted-foreground mb-12">Follow the animation and text to guide your breath.</p>
        
        <div className="relative flex items-center justify-center w-64 h-64">
          <div
            className={cn(
              'absolute inset-0 bg-primary/20 rounded-full transition-transform ease-in-out',
              currentPhase.scale
            )}
            style={{ transitionDuration: `${currentPhase.duration}ms`}}
          />
           <div
            className={cn(
              'absolute inset-8 bg-primary/40 rounded-full transition-transform ease-in-out',
               currentPhase.scale
            )}
             style={{ transitionDuration: `${currentPhase.duration}ms`}}
          />
          <div className="relative z-10 text-center">
             <Wind className="h-16 w-16 text-primary-foreground mx-auto mb-4" />
            <p className={cn(
                "font-bold text-primary-foreground tracking-wider transition-all",
                currentPhase.textClass
              )}
              style={{ transitionDuration: `500ms`}}
            >
              {currentPhase.text}
            </p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
