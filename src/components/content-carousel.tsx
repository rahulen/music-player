"use client";

import Link from 'next/link';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import type { Album, Playlist, Track } from '@/lib/data';
import { usePlayer } from '@/context/player-context';
import { Play } from 'lucide-react';

type Item = (Album | Playlist | Track) & { description?: string };

interface ContentCarouselProps {
  title: string;
  items: Item[];
  type: 'album' | 'playlist' | 'track';
}

function PlayButtonOverlay() {
    return (
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity rounded-lg">
        <Play className="w-12 h-12 text-white fill-white" />
      </div>
    );
}

export default function ContentCarousel({ title, items, type }: ContentCarouselProps) {
  const { playTrack } = usePlayer();

  const renderItem = (item: Item) => {
    const isTrack = 'artist' in item && 'album' in item;
    const link = isTrack ? `/album/${(item as Track).album}` : `/${type}/${item.id}`;
    const name = 'title' in item ? item.title : item.name;

    const cardContent = (
      <Card className="bg-card border-0 group overflow-hidden transition-transform duration-300 ease-in-out hover:scale-105 focus-within:scale-105 focus-within:ring-4 focus-within:ring-accent">
        <CardContent className="relative aspect-square flex flex-col justify-end p-0">
          <Image
            src={item.artwork}
            alt={name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-opacity duration-300 group-hover:opacity-80 rounded-lg"
            data-ai-hint="album cover"
          />
          {type === 'track' && <PlayButtonOverlay />}
        </CardContent>
      </Card>
    );

    const cardFooter = (
      <div className="mt-3">
        <p className="text-lg font-semibold text-foreground truncate group-hover:text-primary group-focus:text-primary">{name}</p>
        {item.description && <p className="text-sm text-muted-foreground truncate">{item.description}</p>}
        {'artist' in item && <p className="text-sm text-muted-foreground truncate">{item.artist}</p>}
      </div>
    );

    if (type === 'track') {
      return (
        <button onClick={() => playTrack(item as Track, items as Track[])} className="text-left focus:outline-none group">
            {cardContent}
            {cardFooter}
        </button>
      );
    }
    
    return (
        <Link href={link} className="block focus:outline-none group">
            {cardContent}
            {cardFooter}
        </Link>
    );
  }

  return (
    <section>
      <h2 className="text-3xl font-bold tracking-tight text-foreground mb-6">{title}</h2>
      <Carousel
        opts={{
          align: 'start',
          slidesToScroll: 'auto',
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-6">
          {items.map((item) => (
            <CarouselItem key={item.id} className="pl-6 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6">
                {renderItem(item)}
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden lg:flex"/>
        <CarouselNext className="hidden lg:flex"/>
      </Carousel>
    </section>
  );
}
