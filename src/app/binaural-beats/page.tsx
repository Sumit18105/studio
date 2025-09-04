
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

const sounds = [
    {
        title: "Focus Music, Binaural Beats Concentration Music for Studying, Super Intelligence",
        description: "Binaural beats for studying and super intelligence.",
        videoId: "U0eLmyJkQBc",
        category: "Binaural Beats"
    },
    {
        title: "Binaural Journey – Delta / Theta / Alpha / Beta / Gamma Wave",
        description: "A journey through all the brainwave states.",
        videoId: "8Yk_KgQrlbg",
        category: "Binaural Beats"
    },
    {
        title: "Deep Focus Music - Binaural Beats Concentration Music",
        description: "Concentration music to help you focus.",
        videoId: "g1LNTAdIi8k",
        category: "Binaural Beats"
    },
    {
        title: "8 Hour Ultimate Deep Sleep: Beta, Alpha, Theta, & Delta",
        description: "An 8-hour track for a deep and restorative sleep.",
        videoId: "mcjnDFtTqZc",
        category: "Binaural Beats"
    },
    {
        title: "Quantum Focus - Increase Focus / Concentration / Memory - Binaural Beats",
        description: "For increasing focus, concentration, and memory.",
        videoId: "F5Tt3LoygCQ",
        category: "Binaural Beats"
    },
    {
        title: "Power Focus - 14 Hz Beta Waves that Improve Concentration",
        description: "14 Hz Beta waves to improve concentration.",
        videoId: "YWIhyOWxKPw",
        category: "Binaural Beats"
    },
    {
        title: "INSTANT Fall Asleep Music 'Deep Sleep Delight' Binaural",
        description: "Fall asleep instantly with this deep sleep music.",
        videoId: "nx82HCQFstM",
        category: "Binaural Beats"
    },
    {
        title: "Super Focus: Flow State Music - Alpha Binaural Beats, Study",
        description: "Achieve a flow state with Alpha binaural beats.",
        videoId: "p2_zDvtPQ-g",
        category: "Binaural Beats"
    },
    {
        title: "The DEEPEST Healing Sleep | 3.2 Hz Delta Brain Waves",
        description: "3.2 Hz Delta brain waves for the deepest healing sleep.",
        videoId: "xsfyb1pStdw",
        category: "Binaural Beats"
    },
    {
        title: "[v2] 90 Minutes of Focused Studying: The Best Binaural Beats",
        description: "90 minutes of the best binaural beats for focused studying.",
        videoId: "Dq-h8LIe6II",
        category: "Binaural Beats"
    },
    {
        title: "Binaural Beats: Theta Binaural Beats Music for Sleep and",
        description: "Theta binaural beats for sleep.",
        videoId: "gEdMDupfW0g",
        category: "Binaural Beats"
    },
    {
        title: "Deep SLEEPING Music (Ultra Relaxing) ALPHA THETA",
        description: "Ultra relaxing Alpha and Theta waves for deep sleep.",
        videoId: "p9_TcCa9xnM",
        category: "Binaural Beats"
    },
    {
        title: "[40 Hz] GAMMA Binaural Beats, Ambient Study Music for",
        description: "40 Hz Gamma waves and ambient music for studying.",
        videoId: "Z8ANihFXlgU",
        category: "Binaural Beats"
    },
    {
        title: "All: Theta, Gamma, Alpha, Delta, and Beta Waves - Blended",
        description: "A blend of all brainwave frequencies.",
        videoId: "7TectlS3B54",
        category: "Binaural Beats"
    },
    {
        title: "Fall Asleep Fast - Sleeping Music For Deep Sleeping",
        description: "Fall asleep fast with this deep sleeping music.",
        videoId: "7pfeoskiltY",
        category: "Binaural Beats"
    },
    {
        title: "30 Minute Focus - Dreamlight Brain.fm Music for Maximum",
        description: "30 minutes of focus music for maximum productivity.",
        videoId: "UpPmnnJcy6A",
        category: "Binaural Beats"
    },
    {
        title: "Binaural Beats: Multi-Wave Healing & Concentration Mix",
        description: "A mix of multiple waves for healing and concentration.",
        videoId: "example-placeholder",
        category: "Binaural Beats"
    },
    {
        title: "Relaxing Nature Sounds for Sleeping",
        description: "Soothing nature sounds to help you fall asleep.",
        videoId: "eKFTSSKCzWA",
        category: "Nature Sounds"
    },
    {
        title: "Relaxing Zen Music with Water Sounds",
        description: "Create a peaceful atmosphere with zen music and water.",
        videoId: "V1RPi2MYptM",
        category: "Nature Sounds"
    },
    {
        title: "Relaxing Music & Rain Sounds – Beautiful Piano Music",
        description: "The calming combination of piano and rain.",
        videoId: "5lN4iXuxONA",
        category: "Nature Sounds"
    },
    {
        title: "Cozy Spring Morning with Healing Nature Sounds",
        description: "Wake up gently with the sounds of a spring morning.",
        videoId: "UZ9uyQI3pF0",
        category: "Nature Sounds"
    },
    {
        title: "Calm Music & Nature Sounds for Relax & Mindfulness",
        description: "Music and nature sounds for relaxation and mindfulness.",
        videoId: "BEDTgGm1Dsg",
        category: "Nature Sounds"
    },
    {
        title: "4Hours of Ambient Music for Focus and Concentration",
        description: "Ambient music with nature scenes for focus.",
        videoId: "nfDhOGy747A",
        category: "Nature Sounds"
    },
    {
        title: "Peaceful Classical Music | Bach, Mozart, Vivaldi...",
        description: "A collection of works from classical masters.",
        videoId: "uk-DSogtQRo",
        category: "Classical"
    },
    {
        title: "Peaceful Classical Music | Bach, Mozart, Debussy...",
        description: "More peaceful works from classical composers.",
        videoId: "lA7TTnZhjdY",
        category: "Classical"
    },
    {
        title: "Chopin – Relaxing Classical Music",
        description: "A selection of relaxing music from Chopin.",
        videoId: "y1dbbrfekAM",
        category: "Classical"
    },
    {
        title: "The Best Relaxing Classical Music Ever by Mozart…",
        description: "A compilation of Mozart's most relaxing pieces.",
        videoId: "QHl6wYCwlcQ",
        category: "Classical"
    },
    {
        title: "Relaxing Music for Stress Relief ~ Calming Music",
        description: "Calming music specifically for stress relief.",
        videoId: "lFcSrYw-ARY",
        category: "Classical"
    },
    {
        title: "Relaxing Music to Calm the Mind – Music for Stress Relief, Relax...",
        description: "Soothing music to calm a busy mind.",
        videoId: "l6zpi90IT1g",
        category: "Classical"
    },
    {
        title: "The World's Best Classical Instrumental Music, Relaxing Guitar Music",
        description: "Relaxing classical guitar instrumentals.",
        videoId: "5GroWAOn8h8",
        category: "Classical"
    },
    {
        title: "Heavenly Music: Relaxing Violin, Cello & Piano Instrumental",
        description: "A beautiful trio of violin, cello, and piano.",
        videoId: "fQrTAn8fWwU",
        category: "Classical"
    },
    {
        title: "80 Minutes of Binaural Woodland Ambience (Nature Sounds)",
        description: "Immerse yourself in the sounds of a woodland.",
        videoId: "Y_hecZEA3D8",
        category: "Nature Sounds"
    },
    {
        title: "Nature Sounds & Relaxing Classical Music – Sound of Birds, Waterfall, Forest",
        description: "A blend of nature sounds and classical music.",
        videoId: "9J4E63RUCMU",
        category: "Nature Sounds"
    },
    {
        title: "6 Hour Healing Music: Nature Sounds, Soothing Music...",
        description: "Extended healing music with nature sounds.",
        videoId: "nK2bVVHPtjc",
        category: "Nature Sounds"
    },
    {
        title: "3 Hours of Amazing Nature Scenery & Relaxing Music",
        description: "Relaxing music set to beautiful nature scenery.",
        videoId: "BHACKCNDMW8",
        category: "Nature Sounds"
    },
    {
        title: "6 Hour Relaxing Music: Nature Sounds, Guitar Instrumental",
        description: "Relaxing guitar music combined with nature sounds.",
        videoId: "vrEXmO5yJIc",
        category: "Nature Sounds"
    },
    {
        title: "6HRS 432 Hz RELAXING AMBIENT Music | Nature Sounds",
        description: "Ambient music at 432 Hz with nature sounds.",
        videoId: "rlXji9ekvyY",
        category: "Nature Sounds"
    },
    {
        title: "Relaxing Music with Nature Sounds – Waterfall HD",
        description: "The calming sound of a waterfall with music.",
        videoId: "lE6RYpe9IT0",
        category: "Nature Sounds"
    },
    {
        title: "Beautiful Relaxing Piano Music with Nature Sounds: Sleep...",
        description: "Piano music and nature sounds for sleep.",
        videoId: "BnyLOcChdzk",
        category: "Classical"
    },
    {
        title: "Deep Relaxation | 2 hours of Classical Music | Relax with ...",
        description: "Two hours of classical music for deep relaxation.",
        videoId: "eFaXP6ezgpo",
        category: "Classical"
    }
];

type Sound = typeof sounds[0];

const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export default function BinauralBeatsPage() {
  const [selectedSoundIndex, setSelectedSoundIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const [progress, setProgress] = useState({ currentTime: 0, duration: 0 });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const selectedSound = selectedSoundIndex !== null ? sounds[selectedSoundIndex] : null;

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
    const nextIndex = (selectedSoundIndex + 1) % sounds.length;
    setSelectedSoundIndex(nextIndex);
    setProgress({ currentTime: 0, duration: 0 });
  };

  const handlePrevious = () => {
    if (selectedSoundIndex === null) return;
    const prevIndex = (selectedSoundIndex - 1 + sounds.length) % sounds.length;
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
