// src/app/mind-games/word-connect/page.tsx
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import WordSearchDisplay from '@/components/games/WordSearchDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { WORD_SEARCH_PUZZLES, MIND_GAMES } from '@/lib/constants';
import type { WordSearchPuzzle, CellCoordinate, WordDirection } from '@/lib/types';
import { ArrowLeft, RefreshCw, Lightbulb, CheckCircle, ListChecks } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';

const pathHighlightColors = [
  'bg-yellow-400/70', 'bg-blue-400/70', 'bg-green-400/70', 
  'bg-purple-400/70', 'bg-pink-400/70', 'bg-indigo-400/70',
  'bg-teal-400/70', 'bg-orange-400/70', 'bg-red-400/70', 'bg-lime-400/70'
];


export default function WordConnectPage() {
  const { toast } = useToast();
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [currentPuzzle, setCurrentPuzzle] = useState<WordSearchPuzzle>(WORD_SEARCH_PUZZLES[currentPuzzleIndex]);
  const [selectedCells, setSelectedCells] = useState<CellCoordinate[]>([]); // Max 2 cells: start and end
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [foundWordPaths, setFoundWordPaths] = useState<{ path: CellCoordinate[], color: string }[]>([]);
  const { addScore } = useAuth();

  const gameInfo = MIND_GAMES.find(g => g.id === 'word-connect');

  const resetGameStateForPuzzle = useCallback((puzzle: WordSearchPuzzle) => {
    setCurrentPuzzle(puzzle);
    setSelectedCells([]);
    setFoundWords([]);
    setFoundWordPaths([]);
  }, []);

  useEffect(() => {
    resetGameStateForPuzzle(WORD_SEARCH_PUZZLES[currentPuzzleIndex]);
  }, [currentPuzzleIndex, resetGameStateForPuzzle]);

  const getPathCells = (start: CellCoordinate, end: CellCoordinate): CellCoordinate[] => {
    const path: CellCoordinate[] = [];
    const dr = Math.sign(end.row - start.row);
    const dc = Math.sign(end.col - start.col);
    let r = start.row;
    let c = start.col;

    while (true) {
      path.push({ row: r, col: c });
      if (r === end.row && c === end.col) break;
      r += dr;
      c += dc;
      if (path.length > 20) break; // Safety break
    }
    return path;
  };
  

  const handleCellClick = (row: number, col: number) => {
    if (foundWords.length === currentPuzzle.words.length) return; // Game over

    const newSelectedCells = [...selectedCells];
    if (newSelectedCells.length === 0) {
      newSelectedCells.push({ row, col });
    } else if (newSelectedCells.length === 1) {
      newSelectedCells.push({ row, col });
      // Attempt to find word
      const [startCell, endCell] = newSelectedCells;
      
      currentPuzzle.words.forEach((wordDef) => {
        if (foundWords.includes(wordDef.text)) return;

        const potentialMatch = 
          (wordDef.start[0] === startCell.row && wordDef.start[1] === startCell.col && wordDef.end[0] === endCell.row && wordDef.end[1] === endCell.col) ||
          (wordDef.start[0] === endCell.row && wordDef.start[1] === endCell.col && wordDef.end[0] === startCell.row && wordDef.end[1] === startCell.col);

        if (potentialMatch) {
          const pathStart = {row: wordDef.start[0], col: wordDef.start[1]};
          const pathEnd = {row: wordDef.end[0], col: wordDef.end[1]};
          const wordPath = getPathCells(pathStart, pathEnd);
          
          let extractedWord = "";
          wordPath.forEach(cell => {
              extractedWord += currentPuzzle.grid[cell.row][cell.col];
          });
          
          if (extractedWord === wordDef.text) {
            setFoundWords(prev => [...prev, wordDef.text]);
            const assignedColor = pathHighlightColors[foundWords.length % pathHighlightColors.length];
            setFoundWordPaths(prev => [...prev, { path: wordPath, color: assignedColor }]);
            toast({
              title: "Word Found!",
              description: `You found "${wordDef.text}"!`,
              variant: "default",
              duration: 2000,
            });

            if (foundWords.length + 1 === currentPuzzle.words.length) {
                addScore(10);
                toast({
                    title: "Congratulations!",
                    description: "You found all the words! (+10 points)",
                    variant: "default",
                    duration: 5000,
                });
            }
          }
        }
      });
      setTimeout(() => setSelectedCells([]), 100); 
    } else { 
      newSelectedCells.splice(0, 2, { row, col });
    }
    setSelectedCells(newSelectedCells);
  };
  
  const handleResetPuzzle = () => {
    resetGameStateForPuzzle(currentPuzzle);
    toast({
      title: "Puzzle Reset",
      description: "The board and found words have been reset.",
    });
  };
  
  const handleNewPuzzle = () => {
    const nextIndex = (currentPuzzleIndex + 1) % WORD_SEARCH_PUZZLES.length;
    setCurrentPuzzleIndex(nextIndex);
     toast({
        title: "New Puzzle",
        description: `Loading puzzle ${nextIndex + 1} of ${WORD_SEARCH_PUZZLES.length}.`,
    });
  };

  if (!gameInfo || !currentPuzzle) {
    return (
      <AppLayout>
        <PageTitle>Error</PageTitle>
        <p>Word Connect game information or puzzle data not found.</p>
      </AppLayout>
    );
  }

  const wordsToFindList = currentPuzzle.words.map(w => w.text);
  const allWordsFound = foundWords.length === wordsToFindList.length;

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
        <div className="flex-grow w-full lg:max-w-xl">
          <PageTitle>{gameInfo.name} - Puzzle {currentPuzzleIndex + 1}</PageTitle>
          <WordSearchDisplay 
            grid={currentPuzzle.grid}
            onCellClick={handleCellClick}
            selectedCells={selectedCells}
            foundWordPaths={foundWordPaths}
          />
        </div>

        <Card className="w-full lg:w-80 sticky top-24 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <ListChecks className="mr-2 h-6 w-6 text-primary" />
              Words to Find
            </CardTitle>
            <CardDescription>Difficulty: {currentPuzzle.difficulty} - {foundWords.length}/{wordsToFindList.length} Found</CardDescription>
             {allWordsFound && (
                <p className="text-green-600 font-semibold flex items-center mt-2">
                    <CheckCircle className="mr-2 h-5 w-5" /> All words found!
                </p>
            )}
          </CardHeader>
          <CardContent className="space-y-3">
            <ul className="space-y-1.5 max-h-60 overflow-y-auto pr-2">
              {wordsToFindList.map((word, idx) => (
                <li 
                  key={idx} 
                  className={cn(
                    "text-base transition-all duration-300",
                    foundWords.includes(word) ? "line-through text-muted-foreground opacity-70" : "text-foreground font-medium"
                  )}
                >
                  {word}
                </li>
              ))}
            </ul>
            <div className="space-y-2 pt-3 border-t">
                <Button onClick={handleResetPuzzle} variant="outline" className="w-full">
                    <RefreshCw className="mr-2 h-5 w-5" /> Reset Current Puzzle
                </Button>
                <Button onClick={handleNewPuzzle} variant="secondary" className="w-full">
                    <Lightbulb className="mr-2 h-5 w-5" /> New Puzzle
                </Button>
                 <p className="text-xs text-muted-foreground pt-2">
                    Click the first and last letter of a word to select it. Words can be horizontal, vertical, or diagonal.
                 </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
