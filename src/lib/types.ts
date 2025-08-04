
import type { LucideIcon } from 'lucide-react';

export interface Game {
  id: string;
  name: string;
  description: string;
  iconHint: string; // For data-ai-hint on placeholder image
  path: string;
  lucideIcon: LucideIcon;
  coverImagePath?: string;
  flagImageFileName?: string; // For GeographyQuiz
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  iconHint: string; // For data-ai-hint on placeholder image
  path: string;
  lucideIcon: LucideIcon;
  coverImagePath?: string;
}

export interface UserScore {
  id: string;
  rank: number;
  name: string;
  avatarUrl?: string; // URL to user's avatar image
  score: number;
}

// For Firestore user documents
export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  avatarUrl: string | null;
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
  direction: WordDirection;
}

export interface WordSearchPuzzle {
  id: string;
  difficulty: string;
  grid: string[][];
  words: WordInPuzzle[];
}

export interface CrackThePinPuzzle {
  id: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  pin: string; // 4-digit string, e.g., "1234"
  hints: string[]; // Array of textual hints
  maxAttempts: number;
}

export type CodePuzzleType = 'findError' | 'fillCode' | 'guessOutput';

export interface BaseCodePuzzle {
  id:string;
  puzzleType: CodePuzzleType;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  language: 'JavaScript' | 'Python' | 'HTML';
  questionText: string;
  explanation: string;
  codeSnippet?: string;
}

export interface FindErrorPuzzle extends BaseCodePuzzle {
  puzzleType: 'findError';
  codeSnippet: string;
  correctAnswerDescription: string;
}

export interface FillCodePuzzle extends BaseCodePuzzle {
  puzzleType: 'fillCode';
  codeSnippetBeforeBlank: string;
  codeSnippetAfterBlank?: string;
  options: string[];
  correctOption: string;
}

export interface GuessOutputPuzzle extends BaseCodePuzzle {
  puzzleType: 'guessOutput';
  codeSnippet: string;
  correctOutput: string;
}

export type CodeMasterPuzzle = FindErrorPuzzle | FillCodePuzzle | GuessOutputPuzzle;

export interface Poem {
  id: string;
  title: string;
  author: string;
  stanzas: string[][];
}

export interface MusicTrack {
  id: string;
  title: string;
  artist?: string;
  audioSrc: string;
  coverImage?: string;
  iconHint?: string;
}

export interface Affirmation {
  id: string;
  text: string;
  category: string;
}

export interface YogaExercise {
  id: string;
  name: string;
  subtitle?: string;
  emoji: string;
  purpose: string;
  steps: string[];
  repetition: string;
  warnings?: string[];
  notes?: string[];
}

// For AI Chat Friend
export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}
