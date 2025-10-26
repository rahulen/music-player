import { playlists } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import TrackList from '@/components/track-list';

export default function PlaylistPage({ params }: { params: { id: string } }) {
  const playlist = playlists.find(p => p.id === params.id);

  if (!playlist) {
    notFound();
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <header className="flex flex-col md:flex-row items-center gap-8 p-6 lg:p-10 bg-gradient-to-b from-card/60 to-background">
        <Image
          src={playlist.artwork}
          alt={`Cover for ${playlist.name}`}
          width={250}
          height={250}
          className="rounded-lg shadow-2xl aspect-square object-cover"
          priority
          data-ai-hint="playlist cover"
        />
        <div className="text-center md:text-left">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Playlist</p>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">{playlist.name}</h1>
          <p className="mt-2 text-xl text-muted-foreground">{playlist.description}</p>
          <p className="mt-4 text-base text-muted-foreground">
            {playlist.tracks.length} songs
          </p>
        </div>
      </header>
      <div className="p-6 lg:p-10">
        <TrackList tracks={playlist.tracks} />
      </div>
    </div>
  );
}
