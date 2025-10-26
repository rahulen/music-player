"use client";

import { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import type { Track, Playlist } from '@/lib/data';

interface PlayerContextType {
  currentTrack: Track | null;
  currentPlaylist: Track[];
  isPlaying: boolean;
  playTrack: (track: Track, playlist?: Track[]) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrev: () => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [currentPlaylist, setCurrentPlaylist] = useState<Track[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);

  const playTrack = (track: Track, playlist: Track[] = [track]) => {
    setCurrentTrack(track);
    setCurrentPlaylist(playlist);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (currentTrack) {
      setIsPlaying(prev => !prev);
    }
  };

  const playNext = () => {
    if (!currentTrack || currentPlaylist.length === 0) return;
    const currentIndex = currentPlaylist.findIndex(t => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % currentPlaylist.length;
    setCurrentTrack(currentPlaylist[nextIndex]);
    setIsPlaying(true);
  };

  const playPrev = () => {
    if (!currentTrack || currentPlaylist.length === 0) return;
    const currentIndex = currentPlaylist.findIndex(t => t.id === currentTrack.id);
    const prevIndex = (currentIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
    setCurrentTrack(currentPlaylist[prevIndex]);
    setIsPlaying(true);
  };

  const value = useMemo(() => ({
    currentTrack,
    currentPlaylist,
    isPlaying,
    playTrack,
    togglePlay,
    playNext,
    playPrev,
  }), [currentTrack, currentPlaylist, isPlaying]);

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (context === undefined) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
}
