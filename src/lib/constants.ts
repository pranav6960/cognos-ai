
import type { Game, Activity, SudokuPuzzle, ChessPuzzle, GeographyQuestion, WordSearchPuzzle, CrackThePinPuzzle, WordInPuzzle } from './types';
import { Puzzle, LayoutGrid, Combine, Flag, KeyRound, CircleDotDashed, Palette, Music2, BookOpenText, Sparkles, Brain, MessageSquare, Settings2, Info } from 'lucide-react';

export const MIND_GAMES: Game[] = [
  {
    id: 'chess-puzzles',
    name: 'Chess Puzzles',
    description: 'Sharpen your tactical mind with challenging chess puzzles.',
    iconHint: 'chess pieces board',
    path: '/mind-games/chess-puzzles',
    lucideIcon: Puzzle,
    coverImagePath: '/images/game-covers/chess-puzzles-cover.jpg',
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
    description: 'Find hidden words in a grid. A classic word search game.',
    iconHint: 'letter grid search',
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
    id: 'crack-the-pin',
    name: 'Crack the Pin',
    description: 'Use hints to deduce the secret 4-digit code.',
    iconHint: 'keypad lock digits',
    path: '/mind-games/crack-the-pin',
    lucideIcon: KeyRound,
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

export const SUDOKU_PUZZLES: SudokuPuzzle[] = [
  {
    id: 'easy-1',
    difficulty: 'Easy',
    board: [
      [5,3,0,0,7,0,0,0,0],
      [6,0,0,1,9,5,0,0,0],
      [0,9,8,0,0,0,0,6,0],
      [8,0,0,0,6,0,0,0,3],
      [4,0,0,8,0,3,0,0,1],
      [7,0,0,0,2,0,0,0,6],
      [0,6,0,0,0,0,2,8,0],
      [0,0,0,4,1,9,0,0,5],
      [0,0,0,0,8,0,0,7,9]
    ],
    solution: [
      [5,3,4,6,7,8,9,1,2],
      [6,7,2,1,9,5,3,4,8],
      [1,9,8,3,4,2,5,6,7],
      [8,5,9,7,6,1,4,2,3],
      [4,2,6,8,5,3,7,9,1],
      [7,1,3,9,2,4,8,5,6],
      [9,6,1,5,3,7,2,8,4],
      [2,8,7,4,1,9,6,3,5],
      [3,4,5,2,8,6,1,7,9]
    ]
  },
  {
    id: 'easy-2',
    difficulty: 'Easy',
    board: [
      [6,0,0,1,9,5,0,0,0],
      [5,3,0,0,7,0,0,0,0],
      [0,9,8,0,0,0,0,6,0],
      [8,0,0,0,6,0,0,0,3],
      [4,0,0,8,0,3,0,0,1],
      [7,0,0,0,2,0,0,0,6],
      [0,6,0,0,0,0,2,8,0],
      [0,0,0,4,1,9,0,0,5],
      [0,0,0,0,8,0,0,7,9]
    ],
    solution: [
      [6,7,2,1,9,5,3,4,8],
      [5,3,4,6,7,8,9,1,2],
      [1,9,8,3,4,2,5,6,7],
      [8,5,9,7,6,1,4,2,3],
      [4,2,6,8,5,3,7,9,1],
      [7,1,3,9,2,4,8,5,6],
      [9,6,1,5,3,7,2,8,4],
      [2,8,7,4,1,9,6,3,5],
      [3,4,5,2,8,6,1,7,9]
    ]
  },
  {
    id: 'easy-3',
    difficulty: 'Easy',
    board: [
      [3,5,0,0,7,0,0,0,0],
      [0,6,0,1,9,5,0,0,0],
      [9,0,8,0,0,0,0,6,0],
      [0,8,0,0,6,0,0,0,3],
      [0,4,0,8,0,3,0,0,1],
      [0,7,0,0,2,0,0,0,6],
      [6,0,0,0,0,0,2,8,0],
      [0,0,0,4,1,9,0,0,5],
      [0,0,0,0,8,0,0,7,9]
    ],
    solution: [
      [3,5,4,6,7,8,9,1,2],
      [7,6,2,1,9,5,3,4,8],
      [9,1,8,3,4,2,5,6,7],
      [5,8,9,7,6,1,4,2,3],
      [2,4,6,8,5,3,7,9,1],
      [1,7,3,9,2,4,8,5,6],
      [6,9,1,5,3,7,2,8,4],
      [8,2,7,4,1,9,6,3,5],
      [4,3,5,2,8,6,1,7,9]
    ]
  },
  {
    id: 'easy-4',
    difficulty: 'Easy',
    board: [
      [6,4,0,0,8,0,0,0,0],
      [7,0,0,2,1,6,0,0,0],
      [0,1,9,0,0,0,0,7,0],
      [9,0,0,0,7,0,0,0,4],
      [5,0,0,9,0,4,0,0,2],
      [8,0,0,0,3,0,0,0,7],
      [0,7,0,0,0,0,3,9,0],
      [0,0,0,5,2,1,0,0,6],
      [0,0,0,0,9,0,0,8,1]
    ],
    solution: [
      [6,4,5,7,8,9,1,2,3],
      [7,8,3,2,1,6,4,5,9],
      [2,1,9,4,5,3,6,7,8],
      [9,6,1,8,7,2,5,3,4],
      [5,3,7,9,6,4,8,1,2],
      [8,2,4,1,3,5,9,6,7],
      [1,7,2,6,4,8,3,9,5],
      [3,9,8,5,2,1,7,4,6],
      [4,5,6,3,9,7,2,8,1]
    ]
  },
  {
    id: 'easy-5',
    difficulty: 'Easy',
    board: [
      [5,3,0,0,7,0,0,0,0],
      [6,0,0,1,9,5,0,0,0],
      [0,9,8,0,0,0,0,6,0],
      [4,0,0,8,0,3,0,0,1],
      [8,0,0,0,6,0,0,0,3],
      [7,0,0,0,2,0,0,0,6],
      [0,6,0,0,0,0,2,8,0],
      [0,0,0,4,1,9,0,0,5],
      [0,0,0,0,8,0,0,7,9]
    ],
    solution: [
      [5,3,4,6,7,8,9,1,2],
      [6,7,2,1,9,5,3,4,8],
      [1,9,8,3,4,2,5,6,7],
      [4,2,6,8,5,3,7,9,1],
      [8,5,9,7,6,1,4,2,3],
      [7,1,3,9,2,4,8,5,6],
      [9,6,1,5,3,7,2,8,4],
      [2,8,7,4,1,9,6,3,5],
      [3,4,5,2,8,6,1,7,9]
    ]
  }
];

export const CHESS_PUZZLES: ChessPuzzle[] = [
  {
    id: 'cp-easy-001',
    difficulty: 'Easy',
    fen: 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2',
    description: 'Black to play and mate in 1.',
    solution: ['Qh4#'],
    turn: 'Black',
  },
  {
    id: 'cp-easy-002',
    difficulty: 'Easy',
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
    description: 'White to play and win material (Scholar\'s Mate threat).',
    solution: ['Nxe5'],
    turn: 'White',
  },
  {
    id: 'cp-medium-001',
    difficulty: 'Medium',
    fen: '5rk1/1ppb2p1/p1p2q1p/2b1p2Q/4P3/2NP4/PPP2PPP/R4RK1 w - - 0 14',
    description: 'White to play and find a strong attacking move.',
    solution: ['Qxf7+'],
    turn: 'White',
  },
  {
    id: 'cp-medium-002',
    difficulty: 'Medium',
    fen: '2kr3r/pp1q1ppp/2p1bn2/8/3P4/1QB2NP1/P4PBP/R3R1K1 w - - 1 18',
    description: 'White to play and win material.',
    solution: ['Qb4'],
    turn: 'White',
  },
  {
    id: 'cp-hard-001',
    difficulty: 'Hard',
    fen: '6k1/5p2/6p1/7p/7P/5qPK/8/8 b - - 1 46',
    description: 'Black to play and force a draw (stalemate).',
    solution: ['Qh1+'],
    turn: 'Black',
  }
];

export const GEOGRAPHY_QUESTIONS: GeographyQuestion[] = [
  {
    id: 'gq-001', countryName: 'United States', flagIconHint: 'USA flag', flagImageFileName: 'usa.svg',
    options: ['United States', 'Canada', 'United Kingdom', 'Liberia'], correctAnswer: 'United States',
  },
  {
    id: 'gq-002', countryName: 'Japan', flagIconHint: 'Japan flag', flagImageFileName: 'japan.svg',
    options: ['China', 'South Korea', 'Japan', 'Vietnam'], correctAnswer: 'Japan',
  },
  {
    id: 'gq-003', countryName: 'Canada', flagIconHint: 'Canada flag', flagImageFileName: 'canada.svg',
    options: ['United States', 'Canada', 'Mexico', 'United Kingdom'], correctAnswer: 'Canada',
  },
  {
    id: 'gq-004', countryName: 'Brazil', flagIconHint: 'Brazil flag', flagImageFileName: 'brazil.svg',
    options: ['Argentina', 'Colombia', 'Brazil', 'Peru'], correctAnswer: 'Brazil',
  },
  {
    id: 'gq-005', countryName: 'Australia', flagIconHint: 'Australia flag', flagImageFileName: 'australia.svg',
    options: ['New Zealand', 'Australia', 'Papua New Guinea', 'Indonesia'], correctAnswer: 'Australia',
  },
  {
    id: 'gq-006', countryName: 'Germany', flagIconHint: 'Germany flag', flagImageFileName: 'germany.svg',
    options: ['France', 'Poland', 'Germany', 'Austria'], correctAnswer: 'Germany',
  },
  {
    id: 'gq-007', countryName: 'France', flagIconHint: 'France flag', flagImageFileName: 'france.svg',
    options: ['Spain', 'Italy', 'France', 'Belgium'], correctAnswer: 'France',
  },
  {
    id: 'gq-008', countryName: 'India', flagIconHint: 'India flag', flagImageFileName: 'india.svg',
    options: ['Pakistan', 'India', 'Bangladesh', 'Nepal'], correctAnswer: 'India',
  },
  {
    id: 'gq-009', countryName: 'South Africa', flagIconHint: 'South Africa flag', flagImageFileName: 'south_africa.svg',
    options: ['Nigeria', 'Kenya', 'South Africa', 'Egypt'], correctAnswer: 'South Africa',
  },
  {
    id: 'gq-010', countryName: 'United Kingdom', flagIconHint: 'UK flag', flagImageFileName: 'uk.svg',
    options: ['Ireland', 'United Kingdom', 'Norway', 'Denmark'], correctAnswer: 'United Kingdom',
  },
];

const fillXsWithRandomLetters = (grid: string[][]): string[][] => {
  const randomLetter = () => String.fromCharCode(65 + Math.floor(Math.random() * 26));
  return grid.map(row =>
    row.map(cell => (cell === 'X' || cell === '' || cell === undefined ? randomLetter() : cell))
  );
};

// Original Puzzle 1
const wordSearchGridActual: string[][] = [
    ['R', 'E', 'A', 'C', 'T', 'A', 'G', 'E', 'N', 'T'],
    ['X', 'X', 'P', 'X', 'F', 'L', 'O', 'W', 'X', 'A'],
    ['C', 'O', 'D', 'E', 'X', 'U', 'X', 'S', 'X', 'I'],
    ['G', 'E', 'N', 'K', 'I', 'T', 'A', 'H', 'X', 'L'],
    ['N', 'E', 'X', 'T', 'J', 'S', 'D', 'A', 'F', 'W'],
    ['T', 'A', 'I', 'L', 'W', 'I', 'N', 'D', 'U', 'I'],
    ['D', 'E', 'B', 'U', 'G', 'X', 'C', 'C', 'N', 'N'],
    ['X', 'H', 'X', 'X', 'X', 'X', 'N', 'N', 'X', 'D'],
    ['X', 'A', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'X'],
    ['S', 'H', 'A', 'D', 'C', 'N', 'X', 'X', 'X', 'X']
];

// Puzzle 2: Nature Theme
const wordSearchGridNature: string[][] = [
    ['M', 'F', 'O', 'R', 'E', 'S', 'T', 'V', 'C', 'C'],
    ['O', 'R', 'A', 'L', 'L', 'E', 'Y', 'M', 'O', 'A'],
    ['U', 'I', 'V', 'X', 'E', 'G', 'A', 'C', 'L', 'N'],
    ['N', 'V', 'X', 'O', 'A', 'L', 'D', 'A', 'A', 'Y'],
    ['T', 'E', 'X', 'C', 'D', 'A', 'C', 'N', 'C', 'O'],
    ['A', 'R', 'X', 'E', 'O', 'C', 'I', 'Y', 'I', 'N'],
    ['I', 'L', 'S', 'A', 'W', 'I', 'E', 'O', 'E', 'X'],
    ['N', 'G', 'E', 'S', 'E', 'R', 'T', 'N', 'R', 'V'],
    ['X', 'L', 'A', 'C', 'I', 'E', 'R', 'O', 'X', 'O'],
    ['M', 'E', 'A', 'D', 'O', 'W', 'X', 'P', 'X', 'L']
];
const natureWords: WordInPuzzle[] = [
    { text: 'FOREST', start: [0, 1], end: [0, 6], direction: 'horizontal' },
    { text: 'RIVER', start: [1, 1], end: [5, 1], direction: 'vertical' },
    { text: 'MOUNTAIN', start: [0, 0], end: [7, 0], direction: 'vertical' },
    { text: 'OCEAN', start: [1, 8], end: [5, 4], direction: 'diagonal_down_left' },
    { text: 'VALLEY', start: [0, 7], end: [4, 7], direction: 'vertical' },
    { text: 'DESERT', start: [7, 2], end: [7, 7], direction: 'horizontal' },
    { text: 'GLACIER', start: [8, 1], end: [8, 7], direction: 'horizontal'},
    { text: 'VOLCANO', start: [0, 7], end: [6, 1], direction: 'diagonal_down_left'},
    { text: 'MEADOW', start: [9, 0], end: [9, 5], direction: 'horizontal' },
    { text: 'CANYON', start: [0, 9], end: [6, 9], direction: 'vertical' }
];

// Puzzle 3: Technology Theme
const wordSearchGridTech: string[][] = [
    ['L', 'S', 'P', 'T', 'O', 'P', 'N', 'S', 'Q', 'N'],
    ['A', 'E', 'N', 'S', 'O', 'R', 'E', 'O', 'U', 'E'],
    ['P', 'R', 'I', 'N', 'T', 'E', 'R', 'N', 'E', 'T'],
    ['T', 'V', 'E', 'X', 'F', 'X', 'W', 'S', 'A', 'W'],
    ['O', 'E', 'R', 'O', 'B', 'O', 'T', 'A', 'R', 'E'],
    ['P', 'R', 'V', 'X', 'T', 'R', 'O', 'R', 'T', 'R'],
    ['X', 'C', 'E', 'C', 'W', 'U', 'I', 'T', 'U', 'K'],
    ['R', 'O', 'R', 'I', 'A', 'O', 'B', 'N', 'M', 'X'],
    ['Q', 'U', 'A', 'N', 'T', 'U', 'M', 'E', 'X', 'X'],
    ['D', 'R', 'O', 'N', 'E', 'A', 'R', 'E', 'X', 'X']
];
const techWords: WordInPuzzle[] = [
    { text: 'LAPTOP', start: [0, 0], end: [5, 0], direction: 'vertical' },
    { text: 'ROBOT', start: [4, 3], end: [4, 7], direction: 'horizontal' },
    { text: 'INTERNET', start: [2, 2], end: [2, 9], direction: 'horizontal' },
    { text: 'SOFTWARE', start: [0, 1], end: [7, 8], direction: 'diagonal_down_right' },
    { text: 'SENSOR', start: [1, 3], end: [1, 8], direction: 'horizontal' },
    { text: 'DRONE', start: [9, 0], end: [9, 4], direction: 'horizontal' },
    { text: 'CIRCUIT', start: [6, 1], end: [0, 7], direction: 'diagonal_up_right' },
    { text: 'NETWORK', start: [0, 6], end: [6, 6], direction: 'vertical' },
    { text: 'QUANTUM', start: [8, 0], end: [8, 6], direction: 'horizontal' },
    { text: 'SERVER', start: [1, 1], end: [6, 1], direction: 'vertical'}
];

// Puzzle 4: Space Theme
const wordSearchGridSpace: string[][] = [
    ['G', 'A', 'L', 'A', 'X', 'Y', 'P', 'R', 'A', 'A'],
    ['R', 'X', 'X', 'X', 'X', 'X', 'L', 'O', 'S', 'S'],
    ['A', 'C', 'O', 'M', 'E', 'T', 'A', 'C', 'T', 'T'],
    ['V', 'P', 'L', 'X', 'B', 'X', 'N', 'K', 'E', 'E'],
    ['I', 'L', 'A', 'N', 'E', 'T', 'O', 'R', 'R', 'R'],
    ['T', 'A', 'N', 'X', 'U', 'X', 'B', 'X', 'O', 'O'],
    ['Y', 'N', 'E', 'B', 'U', 'L', 'A', 'T', 'I', 'I'],
    ['X', 'E', 'T', 'X', 'X', 'U', 'X', 'C', 'D', 'D'],
    ['X', 'T', 'G', 'R', 'A', 'V', 'I', 'T', 'Y', 'X'],
    ['R', 'O', 'C', 'K', 'E', 'T', 'X', 'S', 'E', 'X']
];
const spaceWords: WordInPuzzle[] = [
    { text: 'GALAXY', start: [0, 0], end: [0, 5], direction: 'horizontal' },
    { text: 'PLANET', start: [1, 6], end: [6, 1], direction: 'diagonal_down_left' },
    { text: 'COMET', start: [2, 1], end: [2, 5], direction: 'horizontal' },
    { text: 'METEOR', start: [4, 2], end: [4, 7], direction: 'horizontal' },
    { text: 'ORBIT', start: [6, 5], end: [2, 5], direction: 'vertical' },
    { text: 'ROCKET', start: [9, 0], end: [9, 5], direction: 'horizontal' },
    { text: 'NEBULA', start: [3, 7], end: [8, 2], direction: 'diagonal_down_left'},
    { text: 'ECLIPSE', start: [9, 8], end: [3, 2], direction: 'diagonal_up_left' },
    { text: 'GRAVITY', start: [0, 0], end: [6, 0], direction: 'vertical' },
    { text: 'ASTEROID', start: [0, 9], end: [7, 9], direction: 'vertical' }
];

// Puzzle 5: Food Theme
const wordSearchGridFood: string[][] = [
    ['P', 'I', 'Z', 'Z', 'A', 'S', 'S', 'A', 'L', 'A'],
    ['A', 'X', 'X', 'X', 'X', 'U', 'A', 'X', 'D', 'U'],
    ['N', 'B', 'U', 'R', 'G', 'E', 'R', 'P', 'F', 'F'],
    ['C', 'N', 'O', 'O', 'D', 'L', 'E', 'S', 'F', 'F'],
    ['A', 'O', 'O', 'S', 'H', 'D', 'W', 'I', 'C', 'H'],
    ['K', 'O', 'D', 'A', 'I', 'H', 'D', 'N', 'I', 'I'],
    ['E', 'D', 'L', 'N', 'C', 'O', 'S', 'C', 'X', 'N'],
    ['M', 'U', 'F', 'F', 'I', 'N', 'K', 'E', 'N', 'X'],
    ['T', 'A', 'C', 'O', 'S', 'A', 'C', 'A', 'K', 'E'],
    ['S', 'U', 'S', 'H', 'I', 'H', 'I', 'E', 'X', 'S']
];
const foodWords: WordInPuzzle[] = [
    { text: 'PIZZA', start: [0, 0], end: [0, 4], direction: 'horizontal' },
    { text: 'BURGER', start: [2, 1], end: [2, 6], direction: 'horizontal' },
    { text: 'NOODLES', start: [3, 1], end: [3, 7], direction: 'horizontal' },
    { text: 'SANDWICH', start: [4, 2], end: [4, 9], direction: 'horizontal' },
    { text: 'PANCAKE', start: [0, 0], end: [7, 7], direction: 'diagonal_down_right' },
    { text: 'SALAD', start: [0, 5], end: [0, 9], direction: 'horizontal' },
    { text: 'TACOS', start: [8, 0], end: [8, 4], direction: 'horizontal' },
    { text: 'MUFFIN', start: [7, 0], end: [7, 5], direction: 'horizontal' },
    { text: 'CHICKEN', start: [3, 0], end: [9, 6], direction: 'diagonal_down_right' },
    { text: 'SUSHI', start: [9, 0], end: [5, 4], direction: 'diagonal_up_right'}
];

// Puzzle 6: Sports Theme
const wordSearchGridSports: string[][] = [
    ['C', 'R', 'I', 'C', 'K', 'E', 'T', 'G', 'S', 'B'],
    ['S', 'O', 'X', 'Y', 'X', 'X', 'X', 'O', 'W', 'A'],
    ['T', 'E', 'N', 'N', 'I', 'S', 'X', 'L', 'I', 'S'],
    ['S', 'C', 'X', 'G', 'O', 'L', 'F', 'F', 'M', 'E'],
    ['O', 'C', 'H', 'O', 'C', 'K', 'E', 'Y', 'M', 'B'],
    ['C', 'C', 'X', 'L', 'X', 'X', 'X', 'X', 'I', 'A'],
    ['C', 'E', 'B', 'A', 'D', 'M', 'I', 'N', 'T', 'O'],
    ['E', 'R', 'X', 'A', 'I', 'X', 'W', 'X', 'G', 'L'], // CYCLING was A I
    ['B', 'A', 'S', 'E', 'B', 'A', 'L', 'L', 'X', 'N'],
    ['B', 'O', 'X', 'I', 'N', 'G', 'X', 'X', 'X', 'X']
];
const sportWords: WordInPuzzle[] = [
    { text: 'CRICKET', start: [0, 0], end: [0, 6], direction: 'horizontal' },
    { text: 'TENNIS', start: [2, 0], end: [2, 5], direction: 'horizontal' },
    { text: 'SOCCER', start: [1, 0], end: [7,0], direction: 'vertical' },
    { text: 'HOCKEY', start: [4, 2], end: [4, 7], direction: 'horizontal' },
    { text: 'BASEBALL', start: [8, 0], end: [8, 7], direction: 'horizontal' },
    { text: 'BADMINTON', start: [0, 9], end: [8, 9], direction: 'vertical' },
    { text: 'GOLF', start: [3, 3], end: [3, 6], direction: 'horizontal' },
    { text: 'SWIMMING', start: [0, 8], end: [7, 8], direction: 'vertical' },
    { text: 'CYCLING', start: [0, 3], end: [6, 3], direction: 'vertical' }, // Corrected Cycling to be in grid.
    { text: 'BOXING', start: [9, 0], end: [9, 5], direction: 'horizontal' }
];


const WORD_SEARCH_PUZZLES_LIST: WordSearchPuzzle[] = [
  {
    id: 'ws-puzzle-1',
    difficulty: 'Medium',
    grid: fillXsWithRandomLetters(wordSearchGridActual),
    words: [
      { text: 'REACT', start: [0, 0], end: [0, 4], direction: 'horizontal' },
      { text: 'AGENT', start: [0, 5], end: [0, 9], direction: 'horizontal' },
      { text: 'CODE', start: [2, 0], end: [2, 3], direction: 'horizontal' },
      { text: 'APP', start: [1, 2], end: [3,2], direction: 'vertical' },
      { text: 'FUN', start: [2, 5], end: [4,5], direction: 'vertical' },
      { text: 'NEXTJS', start: [4, 0], end: [4, 5], direction: 'horizontal' },
      { text: 'TAILWIND', start: [5, 0], end: [5, 7], direction: 'horizontal' },
      { text: 'DEBUG', start: [6, 0], end: [6, 4], direction: 'horizontal' },
      { text: 'GENKIT', start: [3, 0], end: [3, 5], direction: 'horizontal' },
      { text: 'FLOW', start: [1,4], end: [1,7], direction: 'horizontal'},
      { text: 'SHADCN', start: [9,0], end: [9,5], direction: 'horizontal' }
    ],
  },
  {
    id: 'ws-puzzle-2',
    difficulty: 'Nature Theme',
    grid: fillXsWithRandomLetters(wordSearchGridNature),
    words: natureWords,
  },
  {
    id: 'ws-puzzle-3',
    difficulty: 'Technology Theme',
    grid: fillXsWithRandomLetters(wordSearchGridTech),
    words: techWords,
  },
  {
    id: 'ws-puzzle-4',
    difficulty: 'Space Theme',
    grid: fillXsWithRandomLetters(wordSearchGridSpace),
    words: spaceWords,
  },
  {
    id: 'ws-puzzle-5',
    difficulty: 'Food Theme',
    grid: fillXsWithRandomLetters(wordSearchGridFood),
    words: foodWords,
  },
  {
    id: 'ws-puzzle-6',
    difficulty: 'Sports Theme',
    grid: fillXsWithRandomLetters(wordSearchGridSports),
    words: sportWords,
  }
];

export { WORD_SEARCH_PUZZLES_LIST as WORD_SEARCH_PUZZLES };


const additionalCountries = [
  "Italy", "Spain", "China", "Russia", "Mexico", "Egypt", "Argentina", "Nigeria", "Turkey", "Saudi Arabia",
  "Iran", "Thailand", "Vietnam", "Poland", "Ukraine", "Netherlands", "Belgium", "Sweden", "Switzerland", "Austria",
  "Greece", "Portugal", "Norway", "Denmark", "Finland", "Ireland", "Czech Republic", "Hungary", "Romania", "Chile",
  "Colombia", "Peru", "Venezuela", "Malaysia", "Singapore", "Philippines", "New Zealand", "Israel", "Iraq", "Pakistan"
];

let questionIdCounter = GEOGRAPHY_QUESTIONS.length + 1;
additionalCountries.forEach(country => {
  if (GEOGRAPHY_QUESTIONS.length < 50) {
    // Find an existing question to ensure flagImageFileName is set if it exists
    const existingQuestion = GEOGRAPHY_QUESTIONS.find(q => q.countryName === country);
    const flagFileName = existingQuestion?.flagImageFileName;

    GEOGRAPHY_QUESTIONS.push({
      id: `gq-${String(questionIdCounter++).padStart(3, '0')}`,
      countryName: country,
      flagIconHint: `${country} flag`,
      ...(flagFileName && { flagImageFileName: flagFileName }), // Only add if flagFileName exists
      options: [country, "Fake Option 1", "Fake Option 2", "Fake Option 3"].sort(() => Math.random() - 0.5), // shuffle
      correctAnswer: country,
    });
  }
});

export const CRACK_THE_PIN_PUZZLES: CrackThePinPuzzle[] = [
  {
    id: 'ctp-medium-1',
    difficulty: 'Medium',
    pin: '4832',
    hints: [
      'The sum of the first and third digits equals the last digit.',
      'Only one digit is even and also a multiple of 4.',
      "The digit '3' is somewhere between two larger digits.",
      'The digits are all different, and the second digit is a perfect cube.',
      'Swapping the first and last digits gives a number divisible by 2 but not by 4.'
    ],
    maxAttempts: 10,
  },
  {
    id: 'ctp-medium-2',
    difficulty: 'Medium',
    pin: '9175',
    hints: [
      'The difference between the first and second digits is equal to the last digit.',
      'The sum of all digits is a prime number.',
      'The third digit is neither prime nor a multiple of 3.',
      'The number formed by the first two digits is greater than the number formed by the last two.',
      'No digit repeats, and the second digit is the only even number.'
    ],
    maxAttempts: 10,
  },
  {
    id: 'ctp-medium-3',
    difficulty: 'Medium',
    pin: '2604',
    hints: [
      'The first and last digits are even and sum to 6.',
      'The number contains both a square and a cube (single-digit).',
      'The middle two digits differ by 6.',
      'Reversing the number gives a value divisible by 4.',
      'The third digit is double the first.'
    ],
    maxAttempts: 10,
  },
  {
    id: 'ctp-medium-4',
    difficulty: 'Medium',
    pin: '7351',
    hints: [
      "The digit '5' is exactly between two digits that differ by 2.",
      'The first digit is the highest among all four.',
      'The number contains no even digits.',
      'The sum of the digits is 16.',
      'The last digit is smaller than the first but greater than the second.'
    ],
    maxAttempts: 10,
  },
  {
    id: 'ctp-medium-5',
    difficulty: 'Medium',
    pin: '8490',
    hints: [
      'The digits form a decreasing-then-increasing pattern.',
      'Only the second digit is a perfect square.',
      'The first and third digits are both divisible by 3.',
      'The sum of the last two digits is the same as the sum of the first two.',
      'Swapping the second and fourth digits forms a number divisible by 5.'
    ],
    maxAttempts: 10,
  },
];
