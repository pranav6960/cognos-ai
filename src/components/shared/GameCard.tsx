// src/components/shared/GameCard.tsx
import Link from 'next/link';
import Image from 'next/image';
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface GameCardProps {
  name: string;
  description: string;
  iconHint: string;
  path: string;
  lucideIcon: LucideIcon;
  coverImagePath?: string;
}

export default function GameCard({ name, description, iconHint, path, lucideIcon: Icon, coverImagePath }: GameCardProps) {
  return (
    <Link href={path} className="group">
      <Card className="h-full flex flex-col overflow-hidden hover:shadow-xl transition-all duration-300 ease-in-out group-hover:scale-105 group-hover:ring-2 group-hover:ring-sky-400 group-hover:ring-offset-2 group-hover:ring-offset-background shadow-sm group-hover:shadow-xl">
        <div className="relative w-full h-48 bg-secondary overflow-hidden">
          {coverImagePath ? (
            <Image
              src={coverImagePath}
              alt={name}
              layout="fill"
              objectFit="cover"
              // className="group-hover:scale-105 transition-transform duration-300" // Removed redundant scaling
            />
          ) : (
            <Image
              src={`https://placehold.co/300x200.png`} // Standard placeholder size
              alt={name}
              layout="fill"
              objectFit="cover"
              // className="group-hover:scale-105 transition-transform duration-300" // Removed redundant scaling
              data-ai-hint={iconHint}
            />
          )}
           <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>
        <CardHeader>
          <div className="flex items-center gap-3 mb-1">
            <Icon className="h-7 w-7 text-primary" />
            <CardTitle className="text-xl">{name}</CardTitle>
          </div>
          <CardDescription className="text-sm min-h-[40px]">{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow" /> {/* Spacer */}
        <CardFooter>
          <Button variant="outline" className="w-full group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
            Play Now <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
