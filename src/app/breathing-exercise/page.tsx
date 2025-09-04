
'use client';

import { useState, useEffect } from 'react';
import AppLayout from '@/components/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Wind } from 'lucide-react';

const breathingCycle = [
  { text: 'Get Ready...', duration: 2000, scale: 'scale-100', textClass: 'text-xl' },
  { text: 'Breathe In', duration: 4000, scale: 'scale-125', textClass: 'text-3xl' },
  { text: 'Hold', duration: 4000, scale: 'scale-125', textClass: 'text-3xl' },
  { text: 'Breathe Out', duration: 6000, scale: 'scale-100', textClass: 'text-xl' },
];

export default function BreathingExercisePage() {
  const [phase, setPhase] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Start animation after a short delay to ensure initial state is rendered
    const startTimer = setTimeout(() => setIsAnimating(true), 100);

    return () => clearTimeout(startTimer);
  }, []);
  
  useEffect(() => {
    if (!isAnimating) return;

    const timer = setTimeout(() => {
      setPhase((prevPhase) => {
        const nextPhase = (prevPhase + 1);
        // Loop back to "Breathe In" after "Breathe Out"
        if (nextPhase >= breathingCycle.length) {
          return 1;
        }
        return nextPhase;
      });
    }, breathingCycle[phase].duration);

    return () => clearTimeout(timer);
  }, [phase, isAnimating]);

  const currentPhase = breathingCycle[phase];
  const scale = isAnimating ? currentPhase.scale : 'scale-100';

  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center h-[calc(100vh-12rem)] text-center">
        <h1 className="text-3xl font-bold font-headline mb-4">Guided Breathing</h1>
        <p className="text-muted-foreground mb-12 max-w-md">Follow the animation and text to guide your breath.</p>
        
        <div className="relative flex items-center justify-center w-52 h-52 sm:w-64 sm:h-64">
          <div
            className={cn(
              'absolute inset-0 bg-primary/20 rounded-full transition-transform ease-in-out',
              scale
            )}
            style={{ transitionDuration: `${currentPhase.duration}ms`}}
          />
           <div
            className={cn(
              'absolute inset-4 sm:inset-8 bg-primary/40 rounded-full transition-transform ease-in-out',
               scale
            )}
             style={{ transitionDuration: `${currentPhase.duration}ms`}}
          />
          <div className="relative z-10 text-center">
             <Wind className="h-12 w-12 sm:h-16 sm:w-16 text-primary-foreground mx-auto mb-4" />
            <p className={cn(
                "font-bold text-primary-foreground tracking-wider transition-all ease-in-out",
                currentPhase.textClass
              )}
              style={{ transitionDuration: `${currentPhase.duration}ms`}}
            >
              {currentPhase.text}
            </p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
