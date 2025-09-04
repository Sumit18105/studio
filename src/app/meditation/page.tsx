
'use client';

import { useState, useRef, useEffect } from 'react';
import YouTube from 'react-youtube';
import type { YouTubePlayer } from 'react-youtube';
import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, ListMusic, Rewind, FastForward, SkipBack, SkipForward } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Slider } from '@/components/ui/slider';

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
    },
    {
        title: "Beautiful Indian Music for Meditation and Yoga",
        description: "Calming music for meditation and yoga practices.",
        videoId: "e0X5-_rnA0g"
    },
    {
        title: "Indian Meditation Music: Yoga Music, Calm Indian Flute Music",
        description: "A blend of yoga and flute music for a serene experience.",
        videoId: "HHtVyGhrPm0"
    },
    {
        title: "Indian Flute Meditation Music ‖ Pure Positive Vibes",
        description: "Uplifting and positive vibes through Indian flute music.",
        videoId: "mr8GBzTsWqM"
    },
    {
        title: "Beautiful Indian Music for Meditation and Yoga 2",
        description: "Another beautiful track for your meditation and yoga sessions.",
        videoId: "6TAD19AmQqM"
    },
    {
        title: "Harmony and Abundance: 432 Hz Deep Indian Meditative",
        description: "Meditative music at 432 Hz to promote harmony and abundance.",
        videoId: "noLG1As7Zyg"
    },
    {
        title: "Relax Music – Indian Sounds – ONE HOUR of indian relaxing",
        description: "One hour of continuous relaxing Indian sounds.",
        videoId: "xHtK2TLYcfI"
    },
    {
        title: "VISHNU ‖ Deep Indian Meditation Music",
        description: "Deep and powerful meditation music dedicated to Vishnu.",
        videoId: "geNfhdtgXjk"
    },
    {
        title: "Relaxing Indian Sitar Music for Meditation",
        description: "The classic sounds of the sitar to guide your meditation.",
        videoId: "FuZgOP5zOQM"
    },
    {
        title: "Music For Meditation ‖ Healing Waves ‖ Ancient Indian Music",
        description: "Ancient Indian music with healing waves for meditation.",
        videoId: "Nf11NapfVo8"
    },
    {
        title: "Indian Meditation Music for Positive Energy Flute Music",
        description: "Flute music designed to bring positive energy to your meditation.",
        videoId: "zZFqDWLsdkA"
    },
    {
        title: "SHIVA ‖ Beautiful Indian Background Music",
        description: "Beautiful Indian background music dedicated to Shiva.",
        videoId: "Qo6eO50oxHc"
    },
    {
        title: "Indian Background Flute Music: Instrumental Meditation Music",
        description: "Instrumental flute music for a peaceful background.",
        videoId: "J65GxJ2v9Wg"
    },
    {
        title: "20 minutes Indian flute music, Yoga Music",
        description: "A 20-minute session of Indian flute music for yoga.",
        videoId: "pgnxK1FZDyQ"
    },
    {
        title: "3 Hour Relaxing Evening Spa Music – Indian Meditation",
        description: "Three hours of relaxing spa music with an Indian touch.",
        videoId: "dUN-UKlJmQk"
    }
];

type Sound = typeof meditationSounds[0];

const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export default function MeditationPage() {
  const [selectedSoundIndex, setSelectedSoundIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const [progress, setProgress] = useState({ currentTime: 0, duration: 0 });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const selectedSound = selectedSoundIndex !== null ? meditationSounds[selectedSoundIndex] : null;

  const updateProgress = () => {
    if (playerRef.current && typeof playerRef.current.getCurrentTime === 'function') {
      const currentTime = playerRef.current.getCurrentTime();
      const duration = playerRef.current.getDuration();
      setProgress({ currentTime, duration });
    }
  };

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(updateProgress, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying]);

  const onReady = (event: { target: YouTubePlayer }) => {
    playerRef.current = event.target;
     if (selectedSoundIndex !== null) {
        event.target.playVideo();
    }
  };

  const handleSelectSound = (sound: Sound, index: number) => {
    if (selectedSound?.videoId === sound.videoId) {
      togglePlay();
    } else {
      setSelectedSoundIndex(index);
      setIsPlaying(true);
      setProgress({ currentTime: 0, duration: 0 });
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
    if (!playerRef.current || typeof playerRef.current.getCurrentTime !== 'function') return;
    const currentTime = playerRef.current.getCurrentTime();
    playerRef.current.seekTo(currentTime + seconds, true);
    updateProgress();
  };

  const handleSliderChange = (value: number[]) => {
    if (!playerRef.current || typeof playerRef.current.seekTo !== 'function' || !playerRef.current.getDuration()) return;
    const newTime = value[0];
    playerRef.current.seekTo(newTime, true);
    setProgress(prev => ({...prev, currentTime: newTime}));
  };

  const handleNext = () => {
    if (selectedSoundIndex === null) return;
    const nextIndex = (selectedSoundIndex + 1) % meditationSounds.length;
    setSelectedSoundIndex(nextIndex);
    setProgress({ currentTime: 0, duration: 0 });
  };

  const handlePrevious = () => {
    if (selectedSoundIndex === null) return;
    const prevIndex = (selectedSoundIndex - 1 + meditationSounds.length) % meditationSounds.length;
    setSelectedSoundIndex(prevIndex);
    setProgress({ currentTime: 0, duration: 0 });
  };

  const opts = {
    height: '0',
    width: '0',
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
      <div className="max-w-6xl mx-auto pb-28 md:pb-20">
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
         <div className="fixed bottom-0 left-0 right-0 z-40 bg-primary/90 backdrop-blur-sm border-t text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-auto py-2 flex flex-col">
            <div className='w-full'>
              <Slider
                  value={[progress.currentTime]}
                  max={progress.duration || 1}
                  onValueChange={handleSliderChange}
                  className="w-full h-1 [&>span:first-child]:h-1 [&>span>span]:h-3 [&>span>span]:w-3 [&>span>span]:-top-1"
              />
              <div className="flex justify-between text-xs mt-1">
                <span>{formatTime(progress.currentTime)}</span>
                <span>{formatTime(progress.duration)}</span>
              </div>
            </div>
             <div className="flex flex-col sm:flex-row items-center justify-between mt-1">
                 <div className="flex items-center gap-3 w-full sm:w-1/4">
                    <ListMusic className="h-8 w-8 text-primary-foreground flex-shrink-0" />
                    <div className="overflow-hidden">
                      <p className="font-bold text-sm truncate">{selectedSound.title}</p>
                      <p className="text-xs opacity-70">Playing now</p>
                    </div>
                </div>
                <div className="flex items-center justify-center gap-2 my-2 sm:my-0">
                    <Button onClick={handlePrevious} size="icon" variant="ghost" className="hover:bg-primary-foreground/10">
                        <SkipBack className="h-5 w-5" />
                    </Button>
                    <Button onClick={() => handleSeek(-10)} size="icon" variant="ghost" className="hidden sm:inline-flex hover:bg-primary-foreground/10">
                        <Rewind className="h-5 w-5" />
                    </Button>
                    <Button onClick={togglePlay} size="icon" variant="secondary" className="w-12 h-12 bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground">
                        {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                    </Button>
                    <Button onClick={() => handleSeek(10)} size="icon" variant="ghost" className="hidden sm:inline-flex hover:bg-primary-foreground/10">
                        <FastForward className="h-5 w-5" />
                    </Button>
                    <Button onClick={handleNext} size="icon" variant="ghost" className="hover:bg-primary-foreground/10">
                        <SkipForward className="h-5 w-5" />
                    </Button>
                </div>
                <div className="w-full sm:w-1/4 flex justify-end">
                </div>
              </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
