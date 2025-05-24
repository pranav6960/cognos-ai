// src/app/mind-games/page.tsx
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import GameCard from '@/components/shared/GameCard';
import { MIND_GAMES } from '@/lib/constants';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";

export default function MindGamesPage() {
  return (
    <AppLayout>
      <PageTitle>Mind Games</PageTitle>
      <Alert className="mb-8 bg-primary/10 border-primary/30">
        <Info className="h-5 w-5 text-primary" />
        <AlertTitle className="text-primary font-semibold">Boost Your Brainpower!</AlertTitle>
        <AlertDescription className="text-primary/80">
          Each completed game awards 10 points. Compete on the leaderboard!
        </AlertDescription>
      </Alert>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {MIND_GAMES.map((game) => (
          <GameCard
            key={game.id}
            name={game.name}
            description={game.description}
            iconHint={game.iconHint}
            path={game.path}
            lucideIcon={game.lucideIcon}
            coverImagePath={game.coverImagePath} // Pass the cover image path
          />
        ))}
      </div>
    </AppLayout>
  );
}
