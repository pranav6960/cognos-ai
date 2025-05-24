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
  coverImagePath?: string; // Added to accept a specific cover image path
}

export default function GameCard({ name, description, iconHint, path, lucideIcon: Icon, coverImagePath }: GameCardProps) {
  return (
    <Link href={path} className="group">
      <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-200">
        <div className="relative w-full h-48 bg-secondary overflow-hidden">
          {coverImagePath ? (
            <Image
              src={coverImagePath}
              alt={name}
              layout="fill"
              objectFit="cover"
              className="group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <Image
              src={`https://placehold.co/300x200.png`} // Standard placeholder size
              alt={name}
              layout="fill"
              objectFit="cover"
              className="group-hover:scale-105 transition-transform duration-300"
              data-ai-hint={iconHint}
            />
          )}
           <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
           <Icon className="absolute top-4 right-4 h-8 w-8 text-white/80" />
        </div>
        <CardHeader>
          <CardTitle className="text-xl">{name}</CardTitle>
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
