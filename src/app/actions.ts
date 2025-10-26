"use server";

import { tracks, type Playlist } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export async function generateAIPlaylist(topic: string): Promise<Playlist> {
  console.log(`Generating AI playlist for: ${topic}`);

  // In a real app, this would call Genkit/Gemini.
  // Here we just simulate it and return a new playlist object.
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Create a pseudo-random selection of tracks
  const shuffledTracks = [...tracks].sort(() => 0.5 - Math.random());
  const selectedTracks = shuffledTracks.slice(0, Math.floor(Math.random() * 5) + 5);

  const newPlaylist: Playlist = {
    id: `ai-${Date.now()}`,
    name: `AI: ${topic}`,
    description: `An AI-generated playlist for "${topic}".`,
    artwork: PlaceHolderImages.find(img => img.id === 'ai-playlist-art')?.imageUrl || '',
    tracks: selectedTracks,
  };

  return newPlaylist;
}
