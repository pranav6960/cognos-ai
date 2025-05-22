// src/components/games/WordSearchDisplay.tsx
"use client";

import type { CellCoordinate } from '@/lib/types';
import { cn } from '@/lib/utils';

interface WordSearchDisplayProps {
  grid: string[][];
  onCellClick: (row: number, col: number) => void;
  selectedCells: CellCoordinate[]; // Max 2 cells: start and end
  foundWordPaths: { path: CellCoordinate[], color: string }[];
}

const pathColors = [
  'bg-yellow-400/70', 'bg-blue-400/70', 'bg-green-400/70', 
  'bg-purple-400/70', 'bg-pink-400/70', 'bg-indigo-400/70',
  'bg-teal-400/70', 'bg-orange-400/70',
];

export default function WordSearchDisplay({ grid, onCellClick, selectedCells, foundWordPaths }: WordSearchDisplayProps) {
  const isCellSelected = (row: number, col: number): boolean => {
    return selectedCells.some(cell => cell.row === row && cell.col === col);
  };

  const getCellFoundPathData = (row: number, col: number): { color: string; isPath: boolean } => {
    for (const foundPath of foundWordPaths) {
      if (foundPath.path.some(cell => cell.row === row && cell.col === col)) {
        return { color: foundPath.color, isPath: true };
      }
    }
    return { color: '', isPath: false };
  };

  if (!grid || grid.length === 0) {
    return <p>Loading grid...</p>;
  }

  return (
    <div 
      className="grid gap-1 bg-muted/30 p-2 rounded-md shadow-md mx-auto border border-muted-foreground/50"
      style={{ gridTemplateColumns: `repeat(${grid[0]?.length || 10}, minmax(0, 1fr))`}}
    >
      {grid.map((rowArr, rowIndex) =>
        rowArr.map((cell, colIndex) => {
          const { color: pathColor, isPath: isFoundInPath } = getCellFoundPathData(rowIndex, colIndex);
          const isSelected = isCellSelected(rowIndex, colIndex);
          
          return (
            <button
              key={`${rowIndex}-${colIndex}`}
              onClick={() => onCellClick(rowIndex, colIndex)}
              className={cn(
                "aspect-square flex items-center justify-center text-lg sm:text-xl font-medium border border-transparent rounded",
                "hover:bg-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:z-10",
                "transition-all duration-150 ease-in-out",
                isSelected && !isFoundInPath && "bg-accent text-accent-foreground scale-105 ring-2 ring-accent",
                isFoundInPath && `${pathColor} text-background font-bold scale-100`,
                !isSelected && !isFoundInPath && "bg-card text-card-foreground"
              )}
              aria-label={`Cell R${rowIndex + 1}C${colIndex + 1} containing ${cell}`}
            >
              {cell}
            </button>
          );
        })
      )}
    </div>
  );
}
