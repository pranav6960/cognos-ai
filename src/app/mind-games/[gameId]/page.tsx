// src/app/mind-games/[gameId]/page.tsx
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MIND_GAMES } from '@/lib/constants';
import { ArrowLeft, PlayCircle, Star } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface GamePageProps {
  params: { gameId: string };
}

const EXCLUDED_GAMES = ['sudoku', 'chess-puzzles', 'geography-quiz', 'word-connect', 'crack-the-pin']; // Games with dedicated pages

export default function GamePage({ params }: GamePageProps) {
  if (EXCLUDED_GAMES.includes(params.gameId)) {
    // This ensures that if a game has a dedicated page (like sudoku or chess-puzzles),
    // this dynamic route handler doesn't try to render it.
    // In a real app, you might redirect or show a specific message,
    // but for now, returning null is sufficient as Next.js will render the dedicated page.
    return null;
  }

  const game = MIND_GAMES.find(g => g.id === params.gameId);

  if (!game) {
    return (
      <AppLayout>
        <PageTitle>Game Not Found</PageTitle>
        <p>The game you are looking for does not exist.</p>
        <Button asChild variant="link" className="mt-4">
          <Link href="/mind-games">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Mind Games
          </Link>
        </Button>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mb-6">
        <Button asChild variant="outline" size="sm">
          <Link href="/mind-games">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Mind Games
          </Link>
        </Button>
      </div>
      <PageTitle>{game.name}</PageTitle>
      <Card className="overflow-hidden">
        <div className="relative w-full h-64 bg-secondary">
          {game.coverImagePath ? (
            <Image
              src={game.coverImagePath}
              alt={game.name}
              layout="fill"
              objectFit="cover"
            />
          ) : (
            <Image
              src={`https://placehold.co/600x300.png`}
              alt={game.name}
              layout="fill"
              objectFit="cover"
              data-ai-hint={game.iconHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
            <game.lucideIcon className="h-12 w-12 text-white" />
          </div>
        </div>
        <CardHeader>
          <CardDescription className="text-lg">{game.description}</CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <p className="text-muted-foreground text-xl">
            This game is currently under development. Check back soon!
          </p>
          <div className="flex justify-center items-center space-x-2 text-yellow-500">
            <Star /> <Star /> <Star /> <Star /> <Star className="opacity-50" />
            <span className="text-muted-foreground ml-2">(Coming Soon)</span>
          </div>
          <Button size="lg" className="text-lg py-6 px-8" disabled>
            <PlayCircle className="mr-2 h-6 w-6" /> Start Playing (Soon)
          </Button>
        </CardContent>
      </Card>
    </AppLayout>
  );
}

export async function generateStaticParams() {
  return MIND_GAMES
    .filter(game => !EXCLUDED_GAMES.includes(game.id))
    .map((game) => ({
      gameId: game.id,
    }));
}
