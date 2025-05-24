import type { LucideIcon } from 'lucide-react';

export interface Game {
  id: string;
  name: string;
  description: string;
  iconHint: string; // For data-ai-hint on placeholder image
  path: string;
  lucideIcon: LucideIcon;
  coverImagePath?: string; // Optional path to a specific cover image
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  iconHint: string; // For data-ai-hint on placeholder image
  path: string;
  lucideIcon: LucideIcon;
}

export interface UserScore {
  id: string;
  rank: number;
  name: string;
  avatarUrl?: string; // URL to user's avatar image
  score: number;
}

// 0 represents an empty cell, numbers 1-9 for filled cells
export type SudokuBoard = (number | 0)[][];

export interface SudokuPuzzle {
  id: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  board: SudokuBoard;
  solution: SudokuBoard;
}

export interface ChessPuzzle {
  id: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  fen: string; // Forsyth-Edwards Notation for the board state
  description: string; // e.g., "White to play and mate in 2"
  solution: string[]; // Array of moves in algebraic notation, e.g., ["Qh5#"] or ["Nf6+", "Kg8", "Qh7#"]
  turn: 'White' | 'Black';
}

export interface GeographyQuestion {
  id: string;
  countryName: string;
  flagIconHint: string; // For data-ai-hint for flag placeholder
  flagImageFileName?: string; // Optional: filename for local flag image in public/images/flags/
  options: string[]; // Array of 4 country names
  correctAnswer: string; // The correct country name from options
}

export type WordDirection =
  | 'horizontal'
  | 'vertical'
  | 'diagonal_down_right'
  | 'diagonal_up_right'
  | 'diagonal_down_left'
  | 'diagonal_up_left';

export interface WordInPuzzle {
  text: string;
  start: [number, number]; // [row, col]
  end: [number, number];   // [row, col]
  direction: WordDirection; // To help reconstruct the path for highlighting
}

export interface WordSearchPuzzle {
  id: string;
  difficulty: string;
  grid: string[][]; // The 10x10 (or other size) grid of characters
  words: WordInPuzzle[];
}

export interface CrackThePinPuzzle {
  id: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  pin: string; // 4-digit string, e.g., "1234"
  hints: string[]; // Array of textual hints
  maxAttempts: number;
}
