import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || 'https://picsum.photos/seed/default/400/400';

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  artwork: string;
  url: string;
  duration: number; // in seconds
}

export interface Album {
  id: string;
  name: string;
  artist: string;
  artwork: string;
  tracks: Track[];
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  artwork: string;
  tracks: Track[];
}

const track1: Track = { id: 't1', title: 'Midnight Bloom', artist: 'Aura', album: 'Neon Dreams', artwork: findImage('album-art-1'), url: '#', duration: 185 };
const track2: Track = { id: 't2', title: 'Crimson Wave', artist: 'Aura', album: 'Neon Dreams', artwork: findImage('album-art-1'), url: '#', duration: 210 };
const track3: Track = { id: 't3', title: 'Future Echoes', artist: 'Aura', album: 'Neon Dreams', artwork: findImage('album-art-1'), url: '#', duration: 240 };
const track4: Track = { id: 't4', title: 'Crystal Grid', artist: 'Vector', album: 'Polygon', artwork: findImage('album-art-2'), url: '#', duration: 192 };
const track5: Track = { id: 't5', title: 'Phase Shift', artist: 'Vector', album: 'Polygon', artwork: findImage('album-art-2'), url: '#', duration: 225 };
const track6: Track = { id: 't6', title: 'Sunset Drive', artist: 'Synth Rider', album: 'Retrowave', artwork: findImage('album-art-3'), url: '#', duration: 305 };
const track7: Track = { id: 't7', title: 'Starfall', artist: 'Synth Rider', album: 'Retrowave', artwork: findImage('album-art-3'), url: '#', duration: 280 };
const track8: Track = { id: 't8', title: 'Whispering Woods', artist: 'Forestra', album: 'Serenity', artwork: findImage('album-art-4'), url: '#', duration: 180 };
const track9: Track = { id: 't9', title: 'River of Time', artist: 'Forestra', album: 'Serenity', artwork: findImage('album-art-4'), url: '#', duration: 212 };
const track10: Track = { id: 't10', title: 'Concrete Jungle', artist: 'Metro', album: 'Highrise', artwork: findImage('album-art-5'), url: '#', duration: 198 };
const track11: Track = { id: 't11', title: 'Rooftop Lights', artist: 'Metro', album: 'Highrise', artwork: findImage('album-art-5'), url: '#', duration: 230 };
const track12: Track = { id: 't12', title: 'Primary Colors', artist: 'Mondrian', album: 'Simplicity', artwork: findImage('album-art-6'), url: '#', duration: 175 };

export const tracks: Track[] = [track1, track2, track3, track4, track5, track6, track7, track8, track9, track10, track11, track12];

export const albums: Album[] = [
  { id: 'album1', name: 'Neon Dreams', artist: 'Aura', artwork: findImage('album-art-1'), tracks: [track1, track2, track3] },
  { id: 'album2', name: 'Polygon', artist: 'Vector', artwork: findImage('album-art-2'), tracks: [track4, track5] },
  { id: 'album3', name: 'Retrowave', artist: 'Synth Rider', artwork: findImage('album-art-3'), tracks: [track6, track7] },
  { id: 'album4', name: 'Serenity', artist: 'Forestra', artwork: findImage('album-art-4'), tracks: [track8, track9] },
  { id: 'album5', name: 'Highrise', artist: 'Metro', artwork: findImage('album-art-5'), tracks: [track10, track11] },
  { id: 'album6', name: 'Simplicity', artist: 'Mondrian', artwork: findImage('album-art-6'), tracks: [track12] },
];

export const playlists: Playlist[] = [
  { id: 'pl1', name: 'Chill Beats', description: 'Relax and unwind.', artwork: findImage('playlist-art-1'), tracks: [track1, track8, track9, track12] },
  { id: 'pl2', name: 'Synthwave Hits', description: '80s vibes for the modern era.', artwork: findImage('playlist-art-3'), tracks: [track6, track7, track2, track3] },
  { id: 'pl3', name: 'Electronic Focus', description: 'Get in the zone.', artwork: findImage('playlist-art-4'), tracks: [track4, track5, track10, track11] },
  { id: 'pl4', name: 'Summer Nights', description: 'The perfect summer soundtrack.', artwork: findImage('playlist-art-5'), tracks: [track2, track6, track11] },
];

export const recentlyPlayed = [
  track6,
  track2,
  track10,
  track8,
  track4,
  track1
];
