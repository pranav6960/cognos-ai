// src/app/mind-games/crack-the-pin/page.tsx
"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { MIND_GAMES, CRACK_THE_PIN_PUZZLES } from '@/lib/constants';
import type { CrackThePinPuzzle } from '@/lib/types';
import { ArrowLeft, KeyRound, Lightbulb, RefreshCw, CheckCircle, XCircle, ListChecks, Info, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

type GameStatus = 'playing' | 'won' | 'lost';
interface FeedbackEntry {
  guess: string;
  bulls: number;
  cows: number;
}

export default function CrackThePinPage() {
  const { toast } = useToast();
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [currentPuzzle, setCurrentPuzzle] = useState<CrackThePinPuzzle>(CRACK_THE_PIN_PUZZLES[currentPuzzleIndex]);
  const [guess, setGuess] = useState<string[]>(Array(4).fill(''));
  const [attemptsLeft, setAttemptsLeft] = useState(currentPuzzle.maxAttempts);
  const [feedbackHistory, setFeedbackHistory] = useState<FeedbackEntry[]>([]);
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');

  const gameInfo = MIND_GAMES.find(g => g.id === 'crack-the-pin');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const newPuzzle = CRACK_THE_PIN_PUZZLES[currentPuzzleIndex];
    setCurrentPuzzle(newPuzzle);
    resetGameStateForPuzzle(newPuzzle);
  }, [currentPuzzleIndex]);

  const resetGameStateForPuzzle = (puzzle: CrackThePinPuzzle) => {
    setGuess(Array(4).fill(''));
    setAttemptsLeft(puzzle.maxAttempts);
    setFeedbackHistory([]);
    setGameStatus('playing');
    if (inputRefs.current[0]) {
        inputRefs.current[0].focus();
    }
  };

  const handleInputChange = (index: number, value: string) => {
    if (gameStatus !== 'playing') return;
    if (/^[0-9]?$/.test(value)) { // Allow empty or 0-9
      const newGuess = [...guess];
      newGuess[index] = value;
      setGuess(newGuess);

      // Move to next input if a digit is entered and it's not the last input
      if (value && index < 3 && inputRefs.current[index + 1]) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !guess[index] && index > 0 && inputRefs.current[index - 1]) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmitGuess = () => {
    if (gameStatus !== 'playing') return;

    const guessedPin = guess.join('');
    if (guessedPin.length !== 4) {
      toast({ title: "Invalid Guess", description: "Please enter a 4-digit PIN.", variant: "destructive" });
      return;
    }

    let bulls = 0;
    let cows = 0;
    const secretPinArray = currentPuzzle.pin.split('');
    const guessArray = guessedPin.split('');

    const secretPinCounts: { [digit: string]: number } = {};
    const guessPinCounts: { [digit: string]: number } = {};

    // Calculate Bulls
    for (let i = 0; i < 4; i++) {
      if (guessArray[i] === secretPinArray[i]) {
        bulls++;
      } else {
        secretPinCounts[secretPinArray[i]] = (secretPinCounts[secretPinArray[i]] || 0) + 1;
        guessPinCounts[guessArray[i]] = (guessPinCounts[guessArray[i]] || 0) + 1;
      }
    }

    // Calculate Cows
    for (const digit in guessPinCounts) {
      if (secretPinCounts[digit]) {
        cows += Math.min(guessPinCounts[digit], secretPinCounts[digit]);
      }
    }

    setFeedbackHistory(prev => [...prev, { guess: guessedPin, bulls, cows }]);
    setAttemptsLeft(prev => prev - 1);

    if (bulls === 4) {
      setGameStatus('won');
      toast({ title: "Congratulations!", description: "You cracked the PIN! (+10 points)", variant: "default", duration: 5000 });
      // TODO: Award points
    } else if (attemptsLeft - 1 === 0) {
      setGameStatus('lost');
      toast({ title: "Game Over", description: `You ran out of attempts. The PIN was ${currentPuzzle.pin}.`, variant: "destructive", duration: 5000 });
    }
    setGuess(Array(4).fill('')); // Clear guess for next attempt
    if (inputRefs.current[0]) {
        inputRefs.current[0].focus();
    }
  };

  const handleNewPuzzle = () => {
    const nextIndex = (currentPuzzleIndex + 1) % CRACK_THE_PIN_PUZZLES.length;
    setCurrentPuzzleIndex(nextIndex);
     toast({
        title: "New Puzzle",
        description: `Loading puzzle ${nextIndex + 1} of ${CRACK_THE_PIN_PUZZLES.length}.`,
    });
  };

  const handleResetPuzzle = () => {
    resetGameStateForPuzzle(currentPuzzle);
    toast({ title: "Puzzle Reset", description: "The current puzzle has been reset." });
  };

  if (!gameInfo) {
    return <AppLayout><PageTitle>Error</PageTitle><p>Crack the Pin game information not found.</p></AppLayout>;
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
        <Card className="flex-grow w-full lg:max-w-2xl shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center text-2xl">
              <KeyRound className="mr-3 h-7 w-7 text-primary" />
              {gameInfo.name} - Puzzle {currentPuzzleIndex + 1}
            </CardTitle>
            <CardDescription>Difficulty: {currentPuzzle.difficulty}. Attempts left: {attemptsLeft}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {gameStatus === 'playing' && (
              <div className="flex justify-center space-x-2 sm:space-x-3">
                {guess.map((digit, index) => (
                  <Input
                    key={index}
                    ref={el => inputRefs.current[index] = el}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleInputChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-12 h-14 sm:w-16 sm:h-16 text-center text-2xl sm:text-3xl font-bold rounded-md shadow-inner focus:ring-2 focus:ring-primary"
                    disabled={gameStatus !== 'playing'}
                    pattern="\d*"
                    inputMode="numeric"
                  />
                ))}
              </div>
            )}

            {gameStatus === 'won' && (
              <div className="text-center p-6 bg-green-500/10 rounded-lg">
                <CheckCircle className="mx-auto h-16 w-16 text-green-600 mb-4" />
                <p className="text-2xl font-semibold text-green-700">You Cracked the PIN!</p>
                <p className="text-lg text-muted-foreground">The PIN was {currentPuzzle.pin}.</p>
              </div>
            )}
            {gameStatus === 'lost' && (
              <div className="text-center p-6 bg-destructive/10 rounded-lg">
                <XCircle className="mx-auto h-16 w-16 text-destructive mb-4" />
                <p className="text-2xl font-semibold text-destructive">Game Over!</p>
                <p className="text-lg text-muted-foreground">The PIN was {currentPuzzle.pin}. Better luck next time!</p>
              </div>
            )}
             <div className="text-center mt-4">
              <Button onClick={handleSubmitGuess} disabled={gameStatus !== 'playing' || guess.some(d => d === '')} size="lg" className="px-8 py-3 text-lg">
                Submit Guess
              </Button>
            </div>
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground">Use the hints to deduce the 4-digit secret code. Each digit is between 0-9.</p>
          </CardFooter>
        </Card>

        <div className="w-full lg:w-96 space-y-6">
            <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="flex items-center">
                <Info className="mr-2 h-6 w-6 text-primary" /> Hints
                </CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                {currentPuzzle.hints.map((hint, index) => (
                    <li key={index} className="text-sm">{hint}</li>
                ))}
                </ul>
            </CardContent>
            </Card>

            <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="flex items-center">
                <ListChecks className="mr-2 h-6 w-6 text-primary" /> Guess History
                </CardTitle>
            </CardHeader>
            <CardContent>
                {feedbackHistory.length === 0 ? (
                <p className="text-sm text-muted-foreground">No guesses made yet.</p>
                ) : (
                <ScrollArea className="h-48">
                    <ul className="space-y-3">
                    {feedbackHistory.slice().reverse().map((fb, index) => (
                        <li key={index} className="text-sm border-b pb-2 mb-2">
                        <span className="font-semibold text-foreground">Guess: {fb.guess}</span> - <span className="text-green-600">Bulls: {fb.bulls}</span>, <span className="text-blue-600">Cows: {fb.cows}</span>
                        </li>
                    ))}
                    </ul>
                </ScrollArea>
                )}
            </CardContent>
            </Card>
            
            <Card className="shadow-lg sticky top-24">
                <CardHeader>
                    <CardTitle className="flex items-center">
                    <Lightbulb className="mr-2 h-6 w-6 text-primary" />
                    Controls
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <Button onClick={handleNewPuzzle} variant="secondary" className="w-full">
                    <RefreshCw className="mr-2 h-5 w-5" /> New Puzzle
                    </Button>
                    <Button onClick={handleResetPuzzle} variant="outline" className="w-full">
                    <RotateCcw className="mr-2 h-5 w-5" /> Reset Current Puzzle
                    </Button>
                </CardContent>
            </Card>
        </div>

      </div>
    </AppLayout>
  );
}

// Helper function for future use if needed:
// function generateFeedback(guess: string, secret: string): { bulls: number, cows: number } {
//   let bulls = 0;
//   let cows = 0;
//   const secretChars = secret.split('');
//   const guessChars = guess.split('');
//   const secretCharCounts: Record<string, number> = {};
//   const guessCharCounts: Record<string, number> = {};

//   // Calculate bulls and count characters for cow calculation
//   for (let i = 0; i < secret.length; i++) {
//     if (guessChars[i] === secretChars[i]) {
//       bulls++;
//     } else {
//       secretCharCounts[secretChars[i]] = (secretCharCounts[secretChars[i]] || 0) + 1;
//       guessCharCounts[guessChars[i]] = (guessCharCounts[guessChars[i]] || 0) + 1;
//     }
//   }

//   // Calculate cows
//   for (const char in guessCharCounts) {
//     if (secretCharCounts[char]) {
//       cows += Math.min(guessCharCounts[char], secretCharCounts[char]);
//     }
//   }
//   return { bulls, cows };
// }
