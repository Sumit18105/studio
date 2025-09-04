
'use client';

import { useState, useRef } from 'react';
import YouTube from 'react-youtube';
import type { YouTubePlayer } from 'react-youtube';
import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, ListMusic, Rewind, FastForward, SkipBack, SkipForward } from 'lucide-react';
import { cn } from '@/lib/utils';

const meditationSounds = [
    {
        title: "Om Chanting",
        description: "Chanting \"Om\" can help reduce stress, improve concentration, and create a sense of peace.",
        videoId: "ijfLsKg8jFY"
    },
    {
        title: "Indian Traditional Music for Mind Relaxing",
        description: "Soothing traditional Indian music to help relax your mind and body.",
        videoId: "ljjoYJYouGo"
    },
    {
        title: "Healing Ragas - Sitar & Tabla",
        description: "A beautiful classical instrumental fusion featuring the Sitar and Tabla to aid in healing and relaxation.",
        videoId: "TXSb_OIMNQg"
    },
    {
        title: "Indian Traditional Sitar Music",
        description: "Enjoy the calming sounds of the sitar for mind relaxation and mental freshness.",
        videoId: "IGOhME0xSUU"
    },
    {
        title: "Morning Meditation Ragas On Sitar",
        description: "Peaceful music for relaxation by B. Sivaramakrishna Rao to start your day.",
        videoId: "pG9HcnkXIB0"
    },
    {
        title: "Hang Drum + Tabla",
        description: "Pure positive energy meditation music for yoga and relaxation.",
        videoId: "hXdmYhb8oFs"
    },
    {
        title: "Meditative Flute Music",
        description: "Relaxing and calming music from Krishna's flute (Madhyamavathi raga).",
        videoId: "ATpdRfzNHHs"
    },
    {
        title: "Indian Classical Tabla and Sitar Music",
        description: "Positive Energy Beats for Relaxation",
        videoId: "v4WgU-LAp-0"
    }
];

type Sound = typeof meditationSounds[0];

export default function MeditationPage() {
  const [selectedSoundIndex, setSelectedSoundIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<YouTubePlayer | null>(null);

  const selectedSound = selectedSoundIndex !== null ? meditationSounds[selectedSoundIndex] : null;

  const onReady = (event: { target: YouTubePlayer }) => {
    playerRef.current = event.target;
    event.target.playVideo();
  };

  const handleSelectSound = (sound: Sound, index: number) => {
    if (selectedSound?.videoId === sound.videoId) {
      togglePlay();
    } else {
      setSelectedSoundIndex(index);
      setIsPlaying(true);
    }
  };
  
  const togglePlay = () => {
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  const handleSeek = (seconds: number) => {
    if (!playerRef.current) return;
    const currentTime = playerRef.current.getCurrentTime();
    playerRef.current.seekTo(currentTime + seconds, true);
  };

  const handleNext = () => {
    if (selectedSoundIndex === null) return;
    const nextIndex = (selectedSoundIndex + 1) % meditationSounds.length;
    setSelectedSoundIndex(nextIndex);
  };

  const handlePrevious = () => {
    if (selectedSoundIndex === null) return;
    const prevIndex = (selectedSoundIndex - 1 + meditationSounds.length) % meditationSounds.length;
    setSelectedSoundIndex(prevIndex);
  };

  const opts = {
    height: '150',
    width: '250',
    playerVars: {
      autoplay: 1,
      controls: 0,
      modestbranding: 1,
      fs: 0,
      iv_load_policy: 3,
    },
  };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto pb-20">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-headline">Meditative Sounds</h1>
            <p className="text-lg text-muted-foreground mt-2">Find a quiet space, put on your headphones, and relax.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {meditationSounds.map((sound, index) => (
                 <Card key={sound.videoId} className={cn("overflow-hidden shadow-md flex flex-col transition-all", selectedSound?.videoId === sound.videoId ? "border-primary" : "")}>
                    <CardHeader>
                        <CardTitle className="text-xl">{sound.title}</CardTitle>
                        <CardDescription className="text-sm h-10">{sound.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow flex items-end">
                       <Button onClick={() => handleSelectSound(sound, index)} className="w-full">
                           {selectedSound?.videoId === sound.videoId && isPlaying ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
                           {selectedSound?.videoId === sound.videoId && isPlaying ? 'Pause' : 'Play Sound'}
                       </Button>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>

       {/* Floating Thumbnail Player - Hidden */}
      {selectedSound && (
        <div className="fixed -top-full -left-full pointer-events-none opacity-0">
            <YouTube
                key={selectedSound.videoId}
                videoId={selectedSound.videoId}
                opts={opts}
                onReady={onReady}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnd={handleNext}
             />
        </div>
      )}

      {/* Custom Controls */}
      {selectedSound && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-card/80 backdrop-blur-sm border-t">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
              <div className="flex items-center gap-3 w-1/3">
                 <ListMusic className="h-6 w-6 text-primary flex-shrink-0" />
                <div>
                  <p className="font-bold text-sm truncate">{selectedSound.title}</p>
                  <p className="text-xs text-muted-foreground">Playing now</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 w-1/3">
                <Button onClick={handlePrevious} size="icon" variant="ghost">
                    <SkipBack className="h-5 w-5" />
                </Button>
                <Button onClick={() => handleSeek(-10)} size="icon" variant="ghost">
                    <Rewind className="h-5 w-5" />
                </Button>
                <Button onClick={togglePlay} size="icon" variant="secondary" className="w-12 h-12">
                    {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                </Button>
                <Button onClick={() => handleSeek(10)} size="icon" variant="ghost">
                    <FastForward className="h-5 w-5" />
                </Button>
                 <Button onClick={handleNext} size="icon" variant="ghost">
                    <SkipForward className="h-5 w-5" />
                </Button>
              </div>
              <div className="w-1/3"></div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
