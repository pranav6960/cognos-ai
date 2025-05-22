// src/components/games/SudokuGrid.tsx
"use client";

import type { SudokuBoard } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import React, { useState, useEffect } from 'react';

interface SudokuGridProps {
  initialBoard: SudokuBoard;
  solutionBoard: SudokuBoard;
  onBoardUpdate: (newBoard: SudokuBoard) => void;
  isSolved: boolean;
}

export default function SudokuGrid({ initialBoard, solutionBoard, onBoardUpdate, isSolved }: SudokuGridProps) {
  const [currentBoard, setCurrentBoard] = useState<SudokuBoard>(initialBoard);

  useEffect(() => {
    setCurrentBoard(initialBoard); // Reset currentBoard when initialBoard changes (e.g. new puzzle)
  }, [initialBoard]);

  const handleInputChange = (rowIndex: number, colIndex: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (/^[1-9]?$/.test(value)) { // Allow empty or 1-9
      const newBoard = currentBoard.map(row => [...row]) as SudokuBoard;
      newBoard[rowIndex][colIndex] = value === '' ? 0 : parseInt(value, 10);
      setCurrentBoard(newBoard);
      onBoardUpdate(newBoard);
    }
  };

  return (
    <div className="grid grid-cols-9 gap-0.5 bg-muted-foreground/50 rounded-md shadow-md overflow-hidden aspect-square mx-auto max-w-md border border-muted-foreground/60">
      {currentBoard.map((row, rowIndex) =>
        row.map((cell, colIndex) => {
          const isInitialValue = initialBoard[rowIndex][colIndex] !== 0;
          const isCorrect = isSolved && cell !== 0 && cell === solutionBoard[rowIndex][colIndex];
          const isIncorrect = isSolved && cell !== 0 && cell !== solutionBoard[rowIndex][colIndex];

          // Add thicker borders for 3x3 subgrids
          const borderClasses: string[] = [];
          if (rowIndex === 2 || rowIndex === 5) borderClasses.push("border-b-2 border-b-muted-foreground/80");
          if (colIndex === 2 || colIndex === 5) borderClasses.push("border-r-2 border-r-muted-foreground/80");
          if (rowIndex === 0) borderClasses.push("border-t-0");
          if (rowIndex === 8) borderClasses.push("border-b-0");
          if (colIndex === 0) borderClasses.push("border-l-0");
          if (colIndex === 8) borderClasses.push("border-r-0");


          return (
            <div
              key={`${rowIndex}-${colIndex}`}
              className={cn(
                "aspect-square flex items-center justify-center bg-card",
                borderClasses.join(' ')
              )}
            >
              <Input
                type="text" // Using text to allow empty string, validation handles numbers
                maxLength={1}
                value={cell === 0 ? '' : cell.toString()}
                onChange={(e) => handleInputChange(rowIndex, colIndex, e)}
                readOnly={isInitialValue}
                className={cn(
                  "w-full h-full text-center text-2xl font-medium p-0 border-0 rounded-none focus:ring-2 focus:ring-primary focus:z-10",
                  isInitialValue ? "bg-card text-foreground font-semibold" : "bg-card text-primary",
                  isCorrect && "text-green-600 font-bold",
                  isIncorrect && "text-destructive font-bold",
                  ( (Math.floor(rowIndex / 3) + Math.floor(colIndex / 3)) % 2 === 0 && !isInitialValue) && "bg-primary/5",
                  ( (Math.floor(rowIndex / 3) + Math.floor(colIndex / 3)) % 2 === 0 && isInitialValue) && "bg-muted/10",
                )}
                aria-label={`Cell R${rowIndex + 1}C${colIndex + 1}`}
              />
            </div>
          );
        })
      )}
    </div>
  );
}
