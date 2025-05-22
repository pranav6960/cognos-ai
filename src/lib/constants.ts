
import type { Game, Activity, SudokuPuzzle, ChessPuzzle, GeographyQuestion, WordSearchPuzzle } from './types';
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


const wordSearchGridActual: string[][] = [
    //0    1    2    3    4    5    6    7    8    9
    ['R', 'E', 'A', 'C', 'T', 'N', 'X', 'Y', 'Z', 'S'], // REACT
    ['A', 'G', 'E', 'N', 'T', 'E', 'A', 'B', 'C', 'H'], // AGENT, SHADCN (down)
    ['C', 'O', 'D', 'E', 'P', 'X', 'P', 'D', 'E', 'A'], // CODE APP
    ['F', 'L', 'O', 'W', 'A', 'T', 'L', 'F', 'G', 'D'], // FLOW
    ['J', 'S', 'F', 'U', 'N', 'J', 'W', 'H', 'I', 'C'], // FUN NEXTJS(JS part)
    ['P', 'N', 'E', 'X', 'T', 'S', 'I', 'J', 'K', 'N'], // NEXTJS(NEXT part)
    ['T', 'A', 'I', 'L', 'W', 'I', 'N', 'D', 'L', 'M'], // TAILWIND
    ['D', 'E', 'B', 'U', 'G', 'C', 'D', 'E', 'F', 'Q'], // DEBUG
    ['G', 'E', 'N', 'K', 'I', 'T', 'G', 'H', 'I', 'R'], // GENKIT
    ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']
];

const createPlaceholderGrid = (): string[][] => Array(10).fill(null).map(() => Array(10).fill('X'));

const natureWords = ["FOREST", "RIVER", "MOUNTAIN", "OCEAN", "VALLEY", "DESERT", "GLACIER", "VOLCANO", "MEADOW", "CANYON"];
const techWords = ["LAPTOP", "ROBOT", "INTERNET", "SOFTWARE", "SENSOR", "DRONE", "CIRCUIT", "NETWORK", "QUANTUM", "SERVER"];
const spaceWords = ["GALAXY", "PLANET", "COMET", "METEOR", "ORBIT", "ROCKET", "NEBULA", "ECLIPSE", "GRAVITY", "ASTEROID"];
const foodWords = ["PIZZA", "BURGER", "NOODLES", "SANDWICH", "PANCAKE", "SALAD", "TACOS", "MUFFIN", "CHICKEN", "SUSHI"];
const sportsWords = ["CRICKET", "TENNIS", "SOCCER", "HOCKEY", "BASEBALL", "BADMINTON", "GOLF", "SWIMMING", "CYCLING", "BOXING"];


const createPlaceholderWords = (words: string[]): WordSearchPuzzle['words'] => 
  words.map((word) => ({
    text: word.toUpperCase(), // Ensure words are uppercase to match typical grid style
    start: [0,0] as [number, number], // Placeholder
    end: [0,0] as [number, number], // Placeholder
    direction: 'horizontal' as 'horizontal' // Placeholder
  }));

export const WORD_SEARCH_PUZZLES_ACTUAL: WordSearchPuzzle[] = [
  {
    id: 'ws-puzzle-1', // Original puzzle
    difficulty: 'Medium',
    grid: wordSearchGridActual, // The actual grid you designed
    words: [
      { text: 'REACT', start: [0, 0], end: [0, 4], direction: 'horizontal' },
      { text: 'AGENT', start: [1, 0], end: [1, 4], direction: 'horizontal' },
      { text: 'CODE', start: [2, 0], end: [2, 3], direction: 'horizontal' },
      { text: 'APP', start: [2, 4], end: [2, 6], direction: 'horizontal' }, // Assuming APP is 3 letters
      { text: 'FUN', start: [4, 2], end: [4, 4], direction: 'horizontal' },
      { text: 'NEXTJS', start: [5, 1], end: [5, 6], direction: 'horizontal' },
      { text: 'TAILWIND', start: [6, 0], end: [6, 7], direction: 'horizontal' },
      { text: 'SHADCN', start: [0, 9], end: [5, 9], direction: 'vertical' },
      { text: 'GENKIT', start: [8, 0], end: [8, 5], direction: 'horizontal' },
      { text: 'FLOW', start: [3, 0], end: [3, 3], direction: 'horizontal' },
      { text: 'DEBUG', start: [7, 0], end: [7, 4], direction: 'horizontal' },
    ],
  },
  {
    id: 'ws-puzzle-2',
    difficulty: 'Nature Theme',
    grid: createPlaceholderGrid(),
    words: createPlaceholderWords(natureWords),
  },
  {
    id: 'ws-puzzle-3',
    difficulty: 'Technology Theme',
    grid: createPlaceholderGrid(),
    words: createPlaceholderWords(techWords),
  },
  {
    id: 'ws-puzzle-4',
    difficulty: 'Space Theme',
    grid: createPlaceholderGrid(),
    words: createPlaceholderWords(spaceWords),
  },
  {
    id: 'ws-puzzle-5',
    difficulty: 'Food Theme',
    grid: createPlaceholderGrid(),
    words: createPlaceholderWords(foodWords),
  },
  {
    id: 'ws-puzzle-6',
    difficulty: 'Sports Theme',
    grid: createPlaceholderGrid(),
    words: createPlaceholderWords(sportsWords),
  }
];

export { WORD_SEARCH_PUZZLES_ACTUAL as WORD_SEARCH_PUZZLES };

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

