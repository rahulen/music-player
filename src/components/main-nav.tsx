"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Cog, Music } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/settings', label: 'Settings', icon: Cog },
];

export default function MainNav() {
  const pathname = usePathname();

  return (
    <TooltipProvider delayDuration={0}>
      <nav className="flex flex-col items-center gap-y-4 bg-background p-4 border-r border-border">
        <Link href="/" className="mb-8 focus:outline-none focus:ring-4 focus:ring-accent rounded-lg">
          <Music className="w-10 h-10 text-primary" />
          <span className="sr-only">Harmonic Home</span>
        </Link>
        <ul className="flex flex-col items-center gap-y-4">
          {navItems.map((item) => (
            <li key={item.href}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center justify-center p-3 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-accent",
                      pathname === item.href
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <item.icon className="w-7 h-7" />
                    <span className="sr-only">{item.label}</span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={10}>
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            </li>
          ))}
        </ul>
      </nav>
    </TooltipProvider>
  );
}
