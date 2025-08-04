// src/components/games/ChessPuzzleDisplay.tsx
"use client";

import React, { useState } from 'react';
import type { ChessPuzzle } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ChessPuzzleDisplayProps {
  puzzle: ChessPuzzle;
  onSolutionShown: () => Promise<void>;
}

export default function ChessPuzzleDisplay({ puzzle, onSolutionShown }: ChessPuzzleDisplayProps) {
  const [showSolution, setShowSolution] = useState(false);
  const { toast } = useToast();

  const handleToggleSolution = () => {
    if(!showSolution){ // Only award points the first time it's shown per puzzle instance
        onSolutionShown();
    }
    setShowSolution(!showSolution);
  };

  const handleCopyFen = () => {
    navigator.clipboard.writeText(puzzle.fen)
      .then(() => {
        toast({ title: "FEN Copied!", description: "Board position copied to clipboard." });
      })
      .catch(err => {
        toast({ title: "Copy Failed", description: "Could not copy FEN to clipboard.", variant: "destructive" });
        console.error('Failed to copy FEN: ', err);
      });
  };
  
  // Basic FEN to board representation (very simplified)
  // This is NOT a full chess board renderer. It's a very basic visual aid.
  const renderBasicBoard = (fen: string) => {
    const boardPart = fen.split(' ')[0];
    const rows = boardPart.split('/');
    
    return (
      <div className="grid grid-cols-8 gap-0.5 bg-muted-foreground/30 p-1 rounded aspect-square max-w-sm mx-auto border border-muted-foreground/50 shadow-md">
        {rows.map((row, rowIndex) => 
          row.split('').flatMap((char, charIndex) => {
            if (isNaN(parseInt(char))) {
              // Piece
              const pieceColor = char === char.toUpperCase() ? 'white' : 'black';
              const isLightSquare = (rowIndex + charIndex + (rowIndex % 2 === 0 ? 0 : 1) ) % 2 === 0; // simplified logic for square color for piece placement
              
              // A very basic representation of pieces
              let pieceSymbol = char.toUpperCase();
              if (pieceSymbol === 'P') pieceSymbol = '♟';
              else if (pieceSymbol === 'N') pieceSymbol = '♞';
              else if (pieceSymbol === 'B') pieceSymbol = '♝';
              else if (pieceSymbol === 'R') pieceSymbol = '♜';
              else if (pieceSymbol === 'Q') pieceSymbol = '♛';
              else if (pieceSymbol === 'K') pieceSymbol = '♚';


              return [<div key={`${rowIndex}-${charIndex}`} className={`aspect-square flex items-center justify-center text-3xl ${isLightSquare ? 'bg-card' : 'bg-muted/30'} ${pieceColor === 'white' ? 'text-foreground' : 'text-primary'}`}>{pieceSymbol}</div>];
            } else {
              // Empty squares
              const emptySquares = parseInt(char);
              return Array(emptySquares).fill(null).map((_, i) => {
                 const currentTotalSquares = row.substring(0, charIndex).split('').reduce((acc, c) => acc + (isNaN(parseInt(c)) ? 1 : parseInt(c)), 0);
                 const isLightSquare = (rowIndex + currentTotalSquares + i) % 2 === (rowIndex % 2); // Correct square coloring

                return <div key={`${rowIndex}-${charIndex}-${i}`} className={`aspect-square ${isLightSquare ? 'bg-card' : 'bg-muted/30'}`}></div>;
              });
            }
          })
        )}
      </div>
    );
  };


  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>Chess Puzzle #{puzzle.id.split('-').pop()}</CardTitle>
                <CardDescription>Difficulty: {puzzle.difficulty}</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={handleCopyFen} aria-label="Copy FEN">
                <Copy className="h-4 w-4 mr-2" /> FEN
            </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Placeholder for a visual chess board */}
        <div className="bg-muted p-4 rounded-md text-center text-sm text-muted-foreground mb-4">
          {renderBasicBoard(puzzle.fen)}
          <p className="mt-2 text-xs">FEN: <code className="bg-background p-1 rounded text-xs">{puzzle.fen}</code></p>
        </div>
        
        <p className="text-lg font-semibold text-center">{puzzle.description}</p>
        <p className="text-md text-muted-foreground text-center">{puzzle.turn} to move.</p>
        
        {showSolution && (
          <div className="mt-4 p-4 bg-primary/10 rounded-md">
            <h4 className="font-semibold text-primary mb-2">Solution:</h4>
            <ol className="list-decimal list-inside space-y-1">
              {puzzle.solution.map((move, index) => (
                <li key={index} className="text-foreground">{move}</li>
              ))}
            </ol>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleToggleSolution} className="w-full">
          <Lightbulb className="mr-2 h-5 w-5" />
          {showSolution ? 'Hide Solution' : 'Show Solution'}
        </Button>
      </CardFooter>
    </Card>
  );
}
