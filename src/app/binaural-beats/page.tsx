
'use client';

import { useState, useRef } from 'react';
import YouTube from 'react-youtube';
import type { YouTubePlayer } from 'react-youtube';
import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, ListMusic, Rewind, FastForward, SkipBack, SkipForward } from 'lucide-react';
import { cn } from '@/lib/utils';

const sounds = [
    {
        title: "Focus & Concentration (Beta Waves)",
        description: "Enhance your focus for work or study with these powerful beta waves.",
        videoId: "WPXy8b22f6s",
        category: "Binaural Beats"
    },
    {
        title: "Deep Sleep & Relaxation (Delta Waves)",
        description: "Drift into a deep, restorative sleep with calming delta waves.",
        videoId: "8mR2-hK53-E",
        category: "Binaural Beats"
    },
    {
        title: "Stress Relief & Meditation (Alpha Waves)",
        description: "Reduce stress and enter a meditative state with peaceful alpha waves.",
        videoId: "7MhI422t4xM",
        category: "Binaural Beats"
    },
    {
        title: "Creativity & Problem Solving (Theta Waves)",
        description: "Unlock your creative potential and find solutions with theta waves.",
        videoId: "L9G3_P7-K8E",
        category: "Binaural Beats"
    },
    {
        title: "Calm Rainforest Sounds",
        description: "Immerse yourself in the soothing sounds of a gentle rainforest shower.",
        videoId: "q76bMs-mupk",
        category: "Nature"
    },
    {
        title: "Relaxing Ocean Waves",
        description: "Let the sound of ocean waves wash away your stress and worries.",
        videoId: "VpJQpS_s5BA",
        category: "Nature"
    },
    {
        title: "Mozart for Studying & Concentration",
        description: "Classical music by Mozart to help improve focus and brain power.",
        videoId: "b2-i8C2dwgo",
        category: "Classical"
    },
    {
        title: "Beethoven's Moonlight Sonata",
        description: "A timeless classical piece for emotional release and deep thought.",
        videoId: "4Tr0otuiQuU",
        category: "Classical"
    }
];

type Sound = typeof sounds[0];

export default function BinauralBeatsPage() {
  const [selectedSoundIndex, setSelectedSoundIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<YouTubePlayer | null>(null);

  const selectedSound = selectedSoundIndex !== null ? sounds[selectedSoundIndex] : null;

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
    const nextIndex = (selectedSoundIndex + 1) % sounds.length;
    setSelectedSoundIndex(nextIndex);
  };

  const handlePrevious = () => {
    if (selectedSoundIndex === null) return;
    const prevIndex = (selectedSoundIndex - 1 + sounds.length) % sounds.length;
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
            <h1 className="text-3xl font-bold font-headline">Binaural Beats, Nature & Classical Sounds</h1>
            <p className="text-lg text-muted-foreground mt-2">Use headphones for the best experience.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sounds.map((sound, index) => (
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
