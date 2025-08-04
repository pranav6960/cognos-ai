// src/app/mind-games/chess-puzzles/page.tsx
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import ChessPuzzleDisplay from '@/components/games/ChessPuzzleDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { CHESS_PUZZLES, MIND_GAMES } from '@/lib/constants';
import type { ChessPuzzle } from '@/lib/types';
import { ArrowLeft, ChevronLeft, ChevronRight, Puzzle as PuzzleIcon, RefreshCw } from 'lucide-react';
import { updateUserScore } from '@/lib/firebase/actions';

export default function ChessPuzzlesPage() {
  const { toast } = useToast();
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [currentPuzzle, setCurrentPuzzle] = useState<ChessPuzzle>(CHESS_PUZZLES[currentPuzzleIndex]);
  
  const gameInfo = MIND_GAMES.find(g => g.id === 'chess-puzzles');

  useEffect(() => {
    setCurrentPuzzle(CHESS_PUZZLES[currentPuzzleIndex]);
  }, [currentPuzzleIndex]);

  const handleNextPuzzle = () => {
    setCurrentPuzzleIndex((prevIndex) => (prevIndex + 1) % CHESS_PUZZLES.length);
  };

  const handlePreviousPuzzle = () => {
    setCurrentPuzzleIndex((prevIndex) => (prevIndex - 1 + CHESS_PUZZLES.length) % CHESS_PUZZLES.length);
  };

  const handleResetPuzzles = () => {
    setCurrentPuzzleIndex(0);
    toast({
      title: "Puzzles Reset",
      description: "Returned to the first puzzle.",
    });
  };
  
  const onSolutionShown = async () => {
    const result = await updateUserScore();
    if (result.success) {
      toast({
        title: "Points Awarded!",
        description: `You've earned 10 points for attempting the puzzle.`,
      });
    } else {
      toast({ title: "Score Error", description: result.error, variant: "destructive" });
    }
  };

  if (!gameInfo) {
    return (
      <AppLayout>
        <PageTitle>Error</PageTitle>
        <p>Chess Puzzles game information not found.</p>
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
      
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="flex-grow w-full lg:max-w-2xl"> {/* Adjusted width for chess board like display */}
          <PageTitle>{gameInfo.name}</PageTitle>
          <ChessPuzzleDisplay puzzle={currentPuzzle} onSolutionShown={onSolutionShown} />
        </div>

        <Card className="w-full lg:w-80 sticky top-24 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <PuzzleIcon className="mr-2 h-6 w-6 text-primary" />
              Puzzle Controls
            </CardTitle>
            <CardDescription>Navigate through puzzles.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <Button onClick={handlePreviousPuzzle} variant="outline" size="icon" aria-label="Previous Puzzle">
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <span className="text-muted-foreground">
                Puzzle {currentPuzzleIndex + 1} of {CHESS_PUZZLES.length}
              </span>
              <Button onClick={handleNextPuzzle} variant="outline" size="icon" aria-label="Next Puzzle">
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
            <Button onClick={handleResetPuzzles} variant="secondary" className="w-full">
              <RefreshCw className="mr-2 h-5 w-5" /> Reset to First Puzzle
            </Button>
            <p className="text-xs text-muted-foreground pt-2">
              Challenge yourself with these tactical chess scenarios. Find the best move!
              Points awarded for attempting the puzzle.
            </p>
             <p className="text-xs text-muted-foreground pt-1">
              Note: Full board interactivity is not yet implemented. Use the FEN to analyze on an external board if desired.
            </p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
