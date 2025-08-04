// src/app/mind-games/sudoku/page.tsx
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import SudokuGrid from '@/components/games/SudokuGrid';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { SUDOKU_PUZZLES, MIND_GAMES } from '@/lib/constants';
import type { SudokuBoard, SudokuPuzzle } from '@/lib/types';
import { ArrowLeft, CheckCircle, RotateCcw, Lightbulb, RefreshCw } from 'lucide-react';
import { updateUserScore } from '@/lib/firebase/actions';

export default function SudokuPage() {
  const { toast } = useToast();
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [currentPuzzle, setCurrentPuzzle] = useState<SudokuPuzzle>(SUDOKU_PUZZLES[currentPuzzleIndex]);
  const [userBoard, setUserBoard] = useState<SudokuBoard>(currentPuzzle.board);
  const [isSolved, setIsSolved] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const gameInfo = MIND_GAMES.find(g => g.id === 'sudoku');

  useEffect(() => {
    const newPuzzle = SUDOKU_PUZZLES[currentPuzzleIndex];
    setCurrentPuzzle(newPuzzle);
    setUserBoard(newPuzzle.board);
    setIsSolved(false);
    setIsChecking(false);
  }, [currentPuzzleIndex]);

  const handleBoardUpdate = (newBoard: SudokuBoard) => {
    setUserBoard(newBoard);
    setIsChecking(false); // Reset checking state if user makes a change
  };

  const handleCheckSolution = async () => {
    setIsChecking(true);
    let allCorrect = true;
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (userBoard[r][c] !== 0 && userBoard[r][c] !== currentPuzzle.solution[r][c]) {
          allCorrect = false;
          break;
        }
        if (userBoard[r][c] === 0 && currentPuzzle.solution[r][c] !== 0) { // Check for unfilled cells
            allCorrect = false; // Not fully solved if there are still empty cells that should be filled
        }
      }
      if (!allCorrect) break;
    }

     // Check if all cells are filled (no zeros left in userBoard that should be non-zero in solution)
    let allFilled = true;
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            if (userBoard[r][c] === 0 && currentPuzzle.solution[r][c] !== 0) {
                allFilled = false;
                break;
            }
        }
        if(!allFilled) break;
    }


    if (allCorrect && allFilled) {
      setIsSolved(true);
      const result = await updateUserScore();
      if(result.success) {
        toast({
            title: "Congratulations!",
            description: "You solved the Sudoku puzzle correctly! (+10 points)",
            variant: "default",
            duration: 5000,
        });
      } else {
         toast({ title: "Score Error", description: result.error, variant: "destructive" });
      }
    } else if (allFilled && !allCorrect) {
       setIsSolved(false); // Keep showing errors
       toast({
        title: "Almost There!",
        description: "Some numbers are incorrect. Keep trying!",
        variant: "destructive",
        duration: 3000,
      });
    }
    else {
      setIsSolved(false); // Keep showing errors if any or if not fully filled
      toast({
        title: "Keep Going!",
        description: allFilled ? "Some numbers are incorrect. Check the highlighted cells." : "The puzzle is not completely filled yet.",
        variant: "default",
        duration: 3000,
      });
    }
  };

  const handleResetBoard = () => {
    setUserBoard(currentPuzzle.board);
    setIsSolved(false);
    setIsChecking(false);
    toast({
      title: "Board Reset",
      description: "The Sudoku board has been reset to its initial state.",
    });
  };
  
  const handleNewPuzzle = () => {
    const nextIndex = (currentPuzzleIndex + 1) % SUDOKU_PUZZLES.length;
    setCurrentPuzzleIndex(nextIndex);
    toast({
        title: "New Puzzle",
        description: `Loading puzzle ${nextIndex + 1} of ${SUDOKU_PUZZLES.length}.`,
    });
    // Effect hook will handle resetting board state based on new currentPuzzleIndex
  };

  if (!gameInfo) {
    return (
      <AppLayout>
        <PageTitle>Error</PageTitle>
        <p>Sudoku game information not found.</p>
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
        <div className="flex-grow w-full lg:max-w-md xl:max-w-lg">
          <PageTitle>{gameInfo.name}</PageTitle>
          <SudokuGrid
            initialBoard={currentPuzzle.board}
            solutionBoard={currentPuzzle.solution}
            onBoardUpdate={handleBoardUpdate}
            isSolved={isChecking} // Pass isChecking to show live feedback only when check button is pressed
          />
        </div>

        <Card className="w-full lg:w-80 sticky top-24 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <gameInfo.lucideIcon className="mr-2 h-6 w-6 text-primary" />
              {gameInfo.name}
            </CardTitle>
            <CardDescription>Difficulty: {currentPuzzle.difficulty} - Puzzle {currentPuzzleIndex + 1} of {SUDOKU_PUZZLES.length}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Fill the grid so that every row, column, and 3x3 box contains all digits from 1 to 9.
            </p>
            <Button onClick={handleCheckSolution} className="w-full" disabled={isSolved}>
              <CheckCircle className="mr-2 h-5 w-5" /> Check Solution
            </Button>
            <Button onClick={handleResetBoard} variant="outline" className="w-full">
              <RotateCcw className="mr-2 h-5 w-5" /> Reset Board
            </Button>
             <Button onClick={handleNewPuzzle} variant="secondary" className="w-full">
              <RefreshCw className="mr-2 h-5 w-5" /> New Puzzle
            </Button>
            {/* <Button variant="ghost" className="w-full text-primary hover:text-primary/80">
              <Lightbulb className="mr-2 h-5 w-5" /> Get a Hint (coming soon)
            </Button> */}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
