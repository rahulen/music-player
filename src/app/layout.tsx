import type { Metadata } from 'next';
import './globals.css';
import { AppProviders } from '@/app/providers';
import MainNav from '@/components/main-nav';
import NowPlayingBar from '@/components/now-playing-bar';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Harmonic WebOS',
  description: 'A modern music player for LG webOS Smart TVs',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground overflow-hidden">
        <AppProviders>
          <div className="relative flex h-screen w-full">
            <MainNav />
            <main className="flex-1 flex flex-col overflow-hidden">
              {children}
            </main>
          </div>
          <NowPlayingBar />
          <Toaster />
        </AppProviders>
      </body>
    </html>
  );
}
