import { albums, playlists, recentlyPlayed } from '@/lib/data';
import ContentCarousel from '@/components/content-carousel';
import AiPlaylistButton from '@/components/ai-playlist-button';

export default function Home() {
  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Welcome to Harmonic
        </h1>
        <p className="text-lg text-muted-foreground">
          Your personal soundstage, designed for the big screen.
        </p>
      </div>
      
      <ContentCarousel title="Recently Played" items={recentlyPlayed} type="track" />
      <ContentCarousel title="Featured Playlists" items={playlists} type="playlist" />
      <ContentCarousel title="New Albums" items={albums} type="album" />

      <div className="pt-8">
        <AiPlaylistButton />
      </div>
    </div>
  );
}
