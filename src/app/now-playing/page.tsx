"use client";

import { usePlayer } from '@/context/player-context';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';

export default function NowPlayingPage() {
  const { currentTrack, isPlaying, togglePlay, playNext, playPrev } = usePlayer();
  const router = useRouter();

  useEffect(() => {
    if (!currentTrack) {
      router.push('/');
    }
  }, [currentTrack, router]);

  if (!currentTrack) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={currentTrack.artwork}
          alt=""
          fill
          className="object-cover scale-110 blur-3xl opacity-30"
          priority
          data-ai-hint="blurry background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background" />
      </div>

      <div className="z-10 flex flex-col items-center justify-center text-center p-8">
        <div className="mb-8">
            <Image
            src={currentTrack.artwork}
            alt={`Cover for ${currentTrack.album}`}
            width={400}
            height={400}
            className="rounded-lg shadow-2xl aspect-square object-cover"
            priority
            data-ai-hint="album cover"
            />
        </div>
        <h1 className="text-5xl font-bold tracking-tight">{currentTrack.title}</h1>
        <p className="mt-2 text-2xl text-muted-foreground">{currentTrack.artist}</p>
        
        <div className="w-full max-w-lg mt-8 space-y-4">
          <Slider defaultValue={[33]} max={100} step={1} className="w-full" />
          <div className="flex items-center justify-center gap-6 mt-4">
            <Button variant="ghost" size="icon" onClick={playPrev} className="w-16 h-16 rounded-full focus:ring-accent">
                <SkipBack className="w-8 h-8" />
            </Button>
            <Button variant="default" size="icon" onClick={togglePlay} className="w-20 h-20 rounded-full bg-primary hover:bg-primary/90 focus:ring-accent">
                {isPlaying ? <Pause className="w-10 h-10" /> : <Play className="w-10 h-10" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={playNext} className="w-16 h-16 rounded-full focus:ring-accent">
                <SkipForward className="w-8 h-8" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
