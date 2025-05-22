import type { Game, Activity } from './types';
import { Puzzle, LayoutGrid, Combine, Flag, FlaskConical, CircleDotDashed, Palette, Music2, BookOpenText, Sparkles, Brain, MessageSquare, Settings2, Info } from 'lucide-react';

export const MIND_GAMES: Game[] = [
  {
    id: 'chess-puzzles',
    name: 'Chess Puzzles',
    description: 'Sharpen your tactical mind with challenging chess puzzles.',
    iconHint: 'chess board',
    path: '/mind-games/chess-puzzles',
    lucideIcon: Puzzle,
  },
  {
    id: 'sudoku',
    name: 'Sudoku',
    description: 'Engage your logical thinking with classic Sudoku grids.',
    iconHint: 'sudoku grid',
    path: '/mind-games/sudoku',
    lucideIcon: LayoutGrid,
  },
  {
    id: 'word-connect',
    name: 'Word Connect',
    description: 'Find hidden words and expand your vocabulary.',
    iconHint: 'letter blocks',
    path: '/mind-games/word-connect',
    lucideIcon: Combine,
  },
  {
    id: 'geography-quiz',
    name: 'Geography Quiz',
    description: 'Test your knowledge of world flags and capitals.',
    iconHint: 'world map flags',
    path: '/mind-games/geography-quiz',
    lucideIcon: Flag,
  },
  {
    id: 'color-sort-bottles',
    name: 'Color Sort Bottles',
    description: 'A fun puzzle sorting colored liquids into bottles.',
    iconHint: 'colored liquids bottles',
    path: '/mind-games/color-sort-bottles',
    lucideIcon: FlaskConical,
  },
];

export const STRESS_RELIEF_ACTIVITIES: Activity[] = [
  {
    id: 'bubble-burst',
    name: 'Bubble Burst',
    description: 'Relax by popping virtual bubbles. Simple, satisfying fun.',
    iconHint: 'soap bubbles',
    path: '/stress-relief/bubble-burst',
    lucideIcon: CircleDotDashed,
  },
  {
    id: 'color-the-image',
    name: 'Coloring Pages',
    description: 'Unwind and express your creativity with digital coloring pages.',
    iconHint: 'coloring book pencils',
    path: '/stress-relief/color-the-image',
    lucideIcon: Palette,
  },
  {
    id: 'soothing-music',
    name: 'Soothing Music',
    description: 'Listen to a curated playlist of calming and meditative music.',
    iconHint: 'headphones nature sounds',
    path: '/stress-relief/soothing-music',
    lucideIcon: Music2,
  },
  {
    id: 'read-a-poem',
    name: 'Poem Reading',
    description: 'Find tranquility in the words of beautiful and inspiring poems.',
    iconHint: 'open book poetry',
    path: '/stress-relief/read-a-poem',
    lucideIcon: BookOpenText,
  },
  {
    id: 'ai-image-generator',
    name: 'AI Image Creator',
    description: 'Turn your imagination into visuals. Create images from text prompts.',
    iconHint: 'ai art abstract',
    path: '/stress-relief/ai-image-generator',
    lucideIcon: Sparkles,
  },
];

export const NAV_LINKS = [
  { href: "/modules", label: "Modules", icon: Brain },
  { href: "/leaderboard", label: "Leaderboard", icon: Info },
  { href: "/feedback", label: "Feedback", icon: MessageSquare },
];

export const APP_NAME = "Cognos";
