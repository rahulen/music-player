"use client";

import type { Track } from '@/lib/data';
import { usePlayer } from '@/context/player-context';
import { cn } from '@/lib/utils';
import { Play, Pause, Music } from 'lucide-react';

interface TrackListProps {
  tracks: Track[];
}

export default function TrackList({ tracks }: TrackListProps) {
  const { playTrack, currentTrack, isPlaying, togglePlay } = usePlayer();

  const handleTrackClick = (track: Track) => {
    if (currentTrack?.id === track.id) {
      togglePlay();
    } else {
      playTrack(track, tracks);
    }
  };

  return (
    <div className="space-y-2">
      {tracks.map((track, index) => {
        const isActive = currentTrack?.id === track.id;
        const duration = new Date(track.duration * 1000).toISOString().substr(14, 5);

        return (
          <button
            key={track.id}
            onClick={() => handleTrackClick(track)}
            className={cn(
              "w-full flex items-center gap-4 p-3 rounded-lg text-left transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-accent",
              isActive ? "bg-primary/20" : "hover:bg-white/10"
            )}
            aria-label={`Play ${track.title} by ${track.artist}`}
          >
            <div className="w-8 text-center text-muted-foreground text-lg flex items-center justify-center">
              {isActive ? (
                isPlaying ? <Pause className="w-5 h-5 text-primary" /> : <Play className="w-5 h-5 text-primary" />
              ) : (
                <span className="group-hover:hidden group-focus:hidden">{index + 1}</span>
              )}
               <div className={cn("hidden items-center justify-center", !isActive && "group-hover:flex group-focus:flex")}>
                 <Play className="w-5 h-5" />
               </div>
            </div>
            <div className="flex-1">
              <p className={cn("font-semibold text-lg", isActive ? "text-primary" : "text-foreground")}>
                {track.title}
              </p>
              <p className="text-muted-foreground text-base">{track.artist}</p>
            </div>
            <p className="text-muted-foreground text-base">{duration}</p>
          </button>
        );
      })}
    </div>
  );
}
