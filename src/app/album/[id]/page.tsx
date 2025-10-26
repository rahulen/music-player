import { albums } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import TrackList from '@/components/track-list';

export default function AlbumPage({ params }: { params: { id: string } }) {
  const album = albums.find(a => a.id === params.id);

  if (!album) {
    notFound();
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <header className="flex flex-col md:flex-row items-center gap-8 p-6 lg:p-10 bg-gradient-to-b from-card/60 to-background">
        <Image
          src={album.artwork}
          alt={`Cover for ${album.name}`}
          width={250}
          height={250}
          className="rounded-lg shadow-2xl aspect-square object-cover"
          priority
          data-ai-hint="album cover"
        />
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">{album.name}</h1>
          <p className="mt-2 text-xl text-muted-foreground">{album.artist}</p>
          <p className="mt-4 text-base text-muted-foreground">
            {album.tracks.length} songs
          </p>
        </div>
      </header>
      <div className="p-6 lg:p-10">
        <TrackList tracks={album.tracks} />
      </div>
    </div>
  );
}
