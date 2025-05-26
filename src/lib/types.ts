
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
  coverImagePath?: string; // Optional path to a specific cover image for activities as well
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

// Types for Code Master game
export type CodePuzzleType = 'findError' | 'fillCode' | 'guessOutput';

export interface BaseCodePuzzle {
  id:string;
  puzzleType: CodePuzzleType;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  language: 'JavaScript' | 'Python' | 'HTML'; // Example languages
  questionText: string; // General instruction or question for the puzzle
  explanation: string; // Explanation of the answer/concept
  codeSnippet?: string; // Optional: Some puzzles might not need a full snippet initially
}

export interface FindErrorPuzzle extends BaseCodePuzzle {
  puzzleType: 'findError';
  codeSnippet: string; // The code containing an error
  // Describes what's wrong or what the user should identify
  correctAnswerDescription: string; 
}

export interface FillCodePuzzle extends BaseCodePuzzle {
  puzzleType: 'fillCode';
  codeSnippetBeforeBlank: string;
  codeSnippetAfterBlank?: string; // Optional if blank is at the end of a line or block
  options: string[]; // Multiple choice options for the blank
  correctOption: string; // The correct string from the options
}

export interface GuessOutputPuzzle extends BaseCodePuzzle {
  puzzleType: 'guessOutput';
  codeSnippet: string; // The code to evaluate
  correctOutput: string; // The expected output as a string
}

export type CodeMasterPuzzle = FindErrorPuzzle | FillCodePuzzle | GuessOutputPuzzle;

export interface Poem {
  id: string;
  title: string;
  author: string;
  stanzas: string[][]; // Array of stanzas, each stanza is an array of lines
}

export interface MusicTrack {
  id: string;
  title: string;
  artist?: string;
  audioSrc: string; // Path to the audio file, e.g., /audio/track1.mp3
  coverImage?: string; // Path to cover image for the track
  iconHint?: string; // For placeholder if coverImage is not available
}

export interface Affirmation {
  id: string;
  text: string;
  category: string;
}

export interface YogaExercise {
  id: string;
  name: string;
  subtitle?: string; // e.g., (Alternate Nostril Breathing)
  emoji: string;
  purpose: string;
  steps: string[];
  repetition: string;
  warnings?: string[];
  notes?: string[];
}
