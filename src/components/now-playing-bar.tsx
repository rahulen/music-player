"use client";

import Image from 'next/image';
import { usePlayer } from '@/context/player-context';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Play, Pause, SkipBack, SkipForward, Volume1, Volume2, VolumeX } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function NowPlayingBar() {
  const { currentTrack, isPlaying, togglePlay, playNext, playPrev } = usePlayer();
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(70);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentTrack) {
      interval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + (100 / currentTrack.duration);
          if (newProgress >= 100) {
            playNext();
            return 0;
          }
          return newProgress;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack, playNext]);

  useEffect(() => {
    setProgress(0);
  }, [currentTrack]);

  if (!currentTrack) {
    return (
      <footer className="fixed bottom-0 left-0 right-0 h-24 bg-card/80 backdrop-blur-md border-t border-border flex items-center justify-center text-muted-foreground z-50">
        <p>No music selected.</p>
      </footer>
    );
  }

  const VolumeIcon = volume === 0 ? VolumeX : volume < 50 ? Volume1 : Volume2;

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-24 bg-card/80 backdrop-blur-md border-t border-border z-50">
      <div className="container mx-auto h-full grid grid-cols-3 items-center px-6">
        <div className="flex items-center gap-4">
          <Link href="/now-playing" className="block focus:outline-none focus:ring-4 focus:ring-accent rounded-md">
            <Image
              src={currentTrack.artwork}
              alt={currentTrack.album}
              width={64}
              height={64}
              className="rounded-md"
              data-ai-hint="album cover"
            />
          </Link>
          <div>
            <p className="font-semibold text-lg text-foreground truncate">{currentTrack.title}</p>
            <p className="text-sm text-muted-foreground truncate">{currentTrack.artist}</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-2">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={playPrev} className="rounded-full focus:ring-accent">
              <SkipBack className="w-6 h-6" />
            </Button>
            <Button variant="default" size="icon" onClick={togglePlay} className="rounded-full w-12 h-12 bg-primary hover:bg-primary/90 focus:ring-accent">
              {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={playNext} className="rounded-full focus:ring-accent">
              <SkipForward className="w-6 h-6" />
            </Button>
          </div>
          <div className="w-full max-w-md flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{new Date(progress / 100 * currentTrack.duration * 1000).toISOString().substr(14, 5)}</span>
            <Slider
              value={[progress]}
              onValueChange={(value) => setProgress(value[0])}
              className="w-full"
            />
            <span className="text-xs text-muted-foreground">{new Date(currentTrack.duration * 1000).toISOString().substr(14, 5)}</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <VolumeIcon className="w-6 h-6 text-muted-foreground" />
          <Slider
            value={[volume]}
            onValueChange={(value) => setVolume(value[0])}
            className="w-32"
          />
        </div>
      </div>
    </footer>
  );
}
