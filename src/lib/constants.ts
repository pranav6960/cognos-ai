
import type { Game, Activity, SudokuPuzzle, ChessPuzzle, GeographyQuestion, WordSearchPuzzle, WordInPuzzle } from './types';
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
    row.map(cell => (cell === 'X' ? randomLetter() : cell))
  );
};

const wordSearchGridActual: string[][] = [
    ['R', 'E', 'A', 'C', 'T', 'N', 'X', 'Y', 'Z', 'S'],
    ['A', 'G', 'E', 'N', 'T', 'E', 'A', 'B', 'C', 'H'],
    ['C', 'O', 'D', 'E', 'A', 'P', 'P', 'D', 'E', 'A'], // CODE, APP
    ['F', 'L', 'O', 'W', 'S', 'A', 'T', 'L', 'F', 'G'], // FLOW
    ['J', 'S', 'F', 'U', 'N', 'J', 'S', 'H', 'I', 'C'], // FUN
    ['P', 'N', 'E', 'X', 'T', 'J', 'S', 'I', 'J', 'N'], // NEXTJS
    ['T', 'A', 'I', 'L', 'W', 'I', 'N', 'D', 'L', 'M'], // TAILWIND
    ['D', 'E', 'B', 'U', 'G', 'C', 'G', 'E', 'F', 'Q'], // DEBUG
    ['G', 'E', 'N', 'K', 'I', 'T', 'N', 'H', 'I', 'R'], // GENKIT
    ['A', 'B', 'C', 'S', 'H', 'A', 'D', 'C', 'N', 'J']  // SHADCN (horizontal end)
];


const WORD_SEARCH_PUZZLES_LIST: WordSearchPuzzle[] = [
  {
    id: 'ws-puzzle-1',
    difficulty: 'Medium',
    grid: fillXsWithRandomLetters(wordSearchGridActual),
    words: [
      { text: 'REACT', start: [0, 0], end: [0, 4], direction: 'horizontal' },
      { text: 'AGENT', start: [1, 0], end: [1, 4], direction: 'horizontal' },
      { text: 'CODE', start: [2, 0], end: [2, 3], direction: 'horizontal' },
      { text: 'APP', start: [2, 4], end: [2, 6], direction: 'horizontal' },
      { text: 'FUN', start: [4, 2], end: [4, 4], direction: 'horizontal' },
      { text: 'NEXTJS', start: [5, 1], end: [5, 6], direction: 'horizontal' },
      { text: 'TAILWIND', start: [6, 0], end: [6, 7], direction: 'horizontal' },
      { text: 'DEBUG', start: [7, 0], end: [7, 4], direction: 'horizontal' },
      { text: 'GENKIT', start: [8, 0], end: [8, 5], direction: 'horizontal' },
      { text: 'FLOW', start: [3,0], end: [3,3], direction: 'horizontal'},
      { text: 'SHADCN', start: [9,3], end: [9,8], direction: 'horizontal' } // Adjusted from original vertical placement
    ],
  },
  {
    id: 'ws-puzzle-2',
    difficulty: 'Nature Theme',
    grid: fillXsWithRandomLetters([
      ['F', 'O', 'R', 'E', 'S', 'T', 'X', 'X', 'X', 'X'],
      ['X', 'M', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'X'], // MOUNTAIN (placeholder for now, actually missing from user's grid design)
      ['R', 'I', 'V', 'E', 'R', 'X', 'X', 'X', 'X', 'X'],
      ['O', 'C', 'E', 'A', 'N', 'X', 'X', 'X', 'X', 'X'],
      ['V', 'A', 'L', 'L', 'E', 'Y', 'X', 'X', 'X', 'X'],
      ['D', 'E', 'S', 'E', 'R', 'T', 'X', 'X', 'X', 'X'],
      ['G', 'L', 'A', 'C', 'I', 'E', 'R', 'X', 'X', 'X'],
      ['V', 'O', 'L', 'C', 'A', 'N', 'O', 'X', 'X', 'X'],
      ['M', 'E', 'A', 'D', 'O', 'W', 'X', 'X', 'X', 'X'],
      ['C', 'A', 'N', 'Y', 'O', 'N', 'X', 'X', 'X', 'X']
    ]),
    words: [
      { text: 'FOREST', start: [0,0], end: [0,5], direction: 'horizontal'},
      { text: 'RIVER', start: [2,0], end: [2,4], direction: 'horizontal'},
      { text: 'OCEAN', start: [3,0], end: [3,4], direction: 'horizontal'},
      { text: 'VALLEY', start: [4,0], end: [4,5], direction: 'horizontal'},
      { text: 'DESERT', start: [5,0], end: [5,5], direction: 'horizontal'},
      { text: 'GLACIER', start: [6,0], end: [6,6], direction: 'horizontal'},
      { text: 'VOLCANO', start: [7,0], end: [7,6], direction: 'horizontal'},
      { text: 'MEADOW', start: [8,0], end: [8,5], direction: 'horizontal'},
      { text: 'CANYON', start: [9,0], end: [9,5], direction: 'horizontal'}
      // MOUNTAIN is omitted as it's not in the user-provided grid for this puzzle
    ],
  },
  {
    id: 'ws-puzzle-3',
    difficulty: 'Technology Theme',
    grid: fillXsWithRandomLetters([
      ['L', 'A', 'P', 'T', 'O', 'P', 'X', 'X', 'X', 'X'],
      ['R', 'O', 'B', 'O', 'T', 'X', 'X', 'X', 'X', 'X'],
      ['I', 'N', 'T', 'E', 'R', 'N', 'E', 'T', 'X', 'X'],
      ['S', 'O', 'F', 'T', 'W', 'A', 'R', 'E', 'X', 'X'],
      ['S', 'E', 'N', 'S', 'O', 'R', 'X', 'X', 'X', 'X'],
      ['D', 'R', 'O', 'N', 'E', 'X', 'X', 'X', 'X', 'X'],
      ['C', 'I', 'R', 'C', 'U', 'I', 'T', 'X', 'X', 'X'],
      ['N', 'E', 'T', 'W', 'O', 'R', 'K', 'X', 'X', 'X'],
      ['Q', 'U', 'A', 'N', 'T', 'U', 'M', 'X', 'X', 'X'],
      ['S', 'E', 'R', 'V', 'E', 'R', 'X', 'X', 'X', 'X']
    ]),
    words: [
      { text: 'LAPTOP', start: [0,0], end: [0,5], direction: 'horizontal'},
      { text: 'ROBOT', start: [1,0], end: [1,4], direction: 'horizontal'},
      { text: 'INTERNET', start: [2,0], end: [2,7], direction: 'horizontal'},
      { text: 'SOFTWARE', start: [3,0], end: [3,7], direction: 'horizontal'},
      { text: 'SENSOR', start: [4,0], end: [4,5], direction: 'horizontal'},
      { text: 'DRONE', start: [5,0], end: [5,4], direction: 'horizontal'},
      { text: 'CIRCUIT', start: [6,0], end: [6,6], direction: 'horizontal'},
      { text: 'NETWORK', start: [7,0], end: [7,6], direction: 'horizontal'},
      { text: 'QUANTUM', start: [8,0], end: [8,6], direction: 'horizontal'},
      { text: 'SERVER', start: [9,0], end: [9,5], direction: 'horizontal'}
    ],
  },
  {
    id: 'ws-puzzle-4',
    difficulty: 'Space Theme',
    grid: fillXsWithRandomLetters([
      ['G', 'A', 'L', 'A', 'X', 'Y', 'X', 'X', 'X', 'X'],
      ['P', 'L', 'A', 'N', 'E', 'T', 'X', 'X', 'X', 'X'],
      ['C', 'O', 'M', 'E', 'T', 'X', 'X', 'X', 'X', 'X'],
      ['M', 'E', 'T', 'E', 'O', 'R', 'X', 'X', 'X', 'X'],
      ['O', 'R', 'B', 'I', 'T', 'X', 'X', 'X', 'X', 'X'],
      ['R', 'O', 'C', 'K', 'E', 'T', 'X', 'X', 'X', 'X'],
      ['N', 'E', 'B', 'U', 'L', 'A', 'X', 'X', 'X', 'X'],
      ['E', 'C', 'L', 'I', 'P', 'S', 'E', 'X', 'X', 'X'],
      ['G', 'R', 'A', 'V', 'I', 'T', 'Y', 'X', 'X', 'X'],
      ['A', 'S', 'T', 'E', 'R', 'O', 'I', 'D', 'X', 'X']
    ]),
    words: [
      { text: 'GALAXY', start: [0,0], end: [0,5], direction: 'horizontal'},
      { text: 'PLANET', start: [1,0], end: [1,5], direction: 'horizontal'},
      { text: 'COMET', start: [2,0], end: [2,4], direction: 'horizontal'},
      { text: 'METEOR', start: [3,0], end: [3,5], direction: 'horizontal'},
      { text: 'ORBIT', start: [4,0], end: [4,4], direction: 'horizontal'},
      { text: 'ROCKET', start: [5,0], end: [5,5], direction: 'horizontal'},
      { text: 'NEBULA', start: [6,0], end: [6,5], direction: 'horizontal'},
      { text: 'ECLIPSE', start: [7,0], end: [7,6], direction: 'horizontal'},
      { text: 'GRAVITY', start: [8,0], end: [8,6], direction: 'horizontal'},
      { text: 'ASTEROID', start: [9,0], end: [9,7], direction: 'horizontal'}
    ],
  },
  {
    id: 'ws-puzzle-5',
    difficulty: 'Food Theme',
    grid: fillXsWithRandomLetters([
      ['P', 'I', 'Z', 'Z', 'A', 'X', 'X', 'X', 'X', 'X'],
      ['B', 'U', 'R', 'G', 'E', 'R', 'X', 'X', 'X', 'X'],
      ['N', 'O', 'O', 'D', 'L', 'E', 'S', 'X', 'X', 'X'],
      ['S', 'A', 'N', 'D', 'W', 'I', 'C', 'H', 'X', 'X'],
      ['P', 'A', 'N', 'C', 'A', 'K', 'E', 'X', 'X', 'X'],
      ['S', 'A', 'L', 'A', 'D', 'X', 'X', 'X', 'X', 'X'],
      ['T', 'A', 'C', 'O', 'S', 'X', 'X', 'X', 'X', 'X'],
      ['M', 'U', 'F', 'F', 'I', 'N', 'X', 'X', 'X', 'X'],
      ['C', 'H', 'I', 'C', 'K', 'E', 'N', 'X', 'X', 'X'],
      ['S', 'U', 'S', 'H', 'I', 'X', 'X', 'X', 'X', 'X']
    ]),
    words: [
      { text: 'PIZZA', start: [0,0], end: [0,4], direction: 'horizontal'},
      { text: 'BURGER', start: [1,0], end: [1,5], direction: 'horizontal'},
      { text: 'NOODLES', start: [2,0], end: [2,6], direction: 'horizontal'},
      { text: 'SANDWICH', start: [3,0], end: [3,7], direction: 'horizontal'},
      { text: 'PANCAKE', start: [4,0], end: [4,6], direction: 'horizontal'},
      { text: 'SALAD', start: [5,0], end: [5,4], direction: 'horizontal'},
      { text: 'TACOS', start: [6,0], end: [6,4], direction: 'horizontal'},
      { text: 'MUFFIN', start: [7,0], end: [7,5], direction: 'horizontal'},
      { text: 'CHICKEN', start: [8,0], end: [8,6], direction: 'horizontal'},
      { text: 'SUSHI', start: [9,0], end: [9,4], direction: 'horizontal'}
    ],
  },
  {
    id: 'ws-puzzle-6',
    difficulty: 'Sports Theme',
    grid: fillXsWithRandomLetters([
      ['C', 'R', 'I', 'C', 'K', 'E', 'T', 'X', 'X', 'X'],
      ['T', 'E', 'N', 'N', 'I', 'S', 'X', 'X', 'X', 'X'],
      ['S', 'O', 'C', 'C', 'E', 'R', 'X', 'X', 'X', 'X'],
      ['H', 'O', 'C', 'K', 'E', 'Y', 'X', 'X', 'X', 'X'],
      ['B', 'A', 'S', 'E', 'B', 'A', 'L', 'L', 'X', 'X'],
      ['B', 'A', 'D', 'M', 'I', 'N', 'T', 'O', 'N', 'X'],
      ['G', 'O', 'L', 'F', 'X', 'X', 'X', 'X', 'X', 'X'],
      ['S', 'W', 'I', 'M', 'M', 'I', 'N', 'G', 'X', 'X'],
      ['C', 'Y', 'C', 'L', 'I', 'N', 'G', 'X', 'X', 'X'],
      ['B', 'O', 'X', 'I', 'N', 'G', 'X', 'X', 'X', 'X']
    ]),
    words: [
      { text: 'CRICKET', start: [0,0], end: [0,6], direction: 'horizontal'},
      { text: 'TENNIS', start: [1,0], end: [1,5], direction: 'horizontal'},
      { text: 'SOCCER', start: [2,0], end: [2,5], direction: 'horizontal'},
      { text: 'HOCKEY', start: [3,0], end: [3,5], direction: 'horizontal'},
      { text: 'BASEBALL', start: [4,0], end: [4,7], direction: 'horizontal'},
      { text: 'BADMINTON', start: [5,0], end: [5,8], direction: 'horizontal'},
      { text: 'GOLF', start: [6,0], end: [6,3], direction: 'horizontal'},
      { text: 'SWIMMING', start: [7,0], end: [7,7], direction: 'horizontal'},
      { text: 'CYCLING', start: [8,0], end: [8,6], direction: 'horizontal'},
      { text: 'BOXING', start: [9,0], end: [9,5], direction: 'horizontal'}
    ],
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
