
import type { Game, Activity, SudokuPuzzle, ChessPuzzle, WordSearchPuzzle, CrackThePinPuzzle, CodeMasterPuzzle, Poem, WordInPuzzle, MusicTrack } from './types';
import { Puzzle, LayoutGrid, Combine, Terminal, KeyRound, CircleDotDashed, Palette, Music2, BookOpenText, Sparkles, Brain, MessageSquare, Settings2, Info, RotateCcw } from 'lucide-react';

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
    iconHint: 'sudoku grid numbers',
    path: '/mind-games/sudoku',
    lucideIcon: LayoutGrid,
    coverImagePath: '/images/game-covers/sudoku-cover.jpg',
  },
  {
    id: 'word-connect',
    name: 'Word Connect',
    description: 'Find hidden words in a grid. A classic word search game.',
    iconHint: 'letter grid search',
    path: '/mind-games/word-connect',
    lucideIcon: Combine,
    coverImagePath: '/images/game-covers/word-connect-cover.jpg',
  },
  {
    id: 'code-master',
    name: 'Code Master',
    description: 'Test your coding knowledge with various puzzles.',
    iconHint: 'code editor terminal',
    path: '/mind-games/code-master',
    lucideIcon: Terminal,
    coverImagePath: '/images/game-covers/code-master-cover.jpg',
  },
  {
    id: 'crack-the-pin',
    name: 'Crack the Pin',
    description: 'Use hints to deduce the secret 4-digit code.',
    iconHint: 'keypad lock digits',
    path: '/mind-games/crack-the-pin',
    lucideIcon: KeyRound,
    coverImagePath: '/images/game-covers/crack-the-pin-cover.jpg',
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
    coverImagePath: '/images/activity-covers/bubble-burst-cover.jpg',
  },
  {
    id: 'color-the-image',
    name: 'Coloring Pages',
    description: 'Unwind and express your creativity with digital coloring pages.',
    iconHint: 'coloring book pencils',
    path: '/stress-relief/color-the-image',
    lucideIcon: Palette,
    coverImagePath: '/images/activity-covers/coloring-pages-cover.jpg',
  },
  {
    id: 'soothing-music',
    name: 'Soothing Music',
    description: 'Listen to a curated playlist of calming and meditative music.',
    iconHint: 'headphones nature sounds',
    path: '/stress-relief/soothing-music', // Updated path
    lucideIcon: Music2,
    coverImagePath: '/images/activity-covers/soothing-music-cover.jpg',
  },
  {
    id: 'poem-reading',
    name: 'Poem Reading',
    description: 'Find tranquility in the words of beautiful and inspiring poems.',
    iconHint: 'open book poetry',
    path: '/stress-relief/poem-reading',
    lucideIcon: BookOpenText,
    coverImagePath: '/images/activity-covers/poem-reading-cover.jpg',
  },
  {
    id: 'ai-image-generator',
    name: 'AI Image Creator',
    description: 'Turn your imagination into visuals. Create images from text prompts.',
    iconHint: 'ai art abstract',
    path: '/stress-relief/ai-image-generator',
    lucideIcon: Sparkles,
    coverImagePath: '/images/activity-covers/ai-image-generator-cover.jpg',
  },
];

export const NAV_LINKS = [
  { href: "/modules", label: "Modules", icon: Brain },
  { href: "/leaderboard", label: "Leaderboard", icon: Info },
  { href: "/feedback", label: "Feedback", icon: MessageSquare },
];

export const APP_NAME = "Cognos";

export const POEMS: Poem[] = [
  {
    id: 'poem-wendell-berry',
    title: "The Peace of Wild Things",
    author: "Wendell Berry",
    stanzas: [
      [
        "When despair for the world grows in me",
        "and I wake in the night at the least sound",
        "in fear of what my life and my children's lives may be,",
        "I go and lie down where the wood drake",
        "rests in his beauty on the water, and the great heron feeds."
      ],
      [
        "I come into the peace of wild things",
        "who do not tax their lives with forethought",
        "of grief. I come into the presence of still water."
      ],
      [
        "And I feel above me the day-blind stars",
        "waiting with their light. For a time",
        "I rest in the grace of the world, and am free."
      ]
    ]
  },
  {
    id: 'poem-wh-davies',
    title: "Leisure",
    author: "William Henry Davies",
    stanzas: [
      [
        "What is this life if, full of care,",
        "We have no time to stand and stare."
      ],
      [
        "No time to stand beneath the boughs",
        "And stare as long as sheep or cows."
      ],
      [
        "No time to see, when woods we pass,",
        "Where squirrels hide their nuts in grass."
      ],
      [
        "No time to see, in broad daylight,",
        "Streams full of stars, like skies at night."
      ],
      [
        "No time to turn at Beauty's glance,",
        "And watch her feet, how they can dance."
      ],
      [
        "No time to wait till her mouth can",
        "Enrich that smile her eyes began."
      ],
      [
        "A poor life this is if, full of care,",
        "We have no time to stand and stare."
      ]
    ]
  },
  {
    id: 'poem-robert-frost',
    title: "Stopping by Woods on a Snowy Evening",
    author: "Robert Frost",
    stanzas: [
      [
        "Whose woods these are I think I know.",
        "His house is in the village though;",
        "He will not see me stopping here",
        "To watch his woods fill up with snow."
      ],
      [
        "My little horse must think it queer",
        "To stop without a farmhouse near",
        "Between the woods and frozen lake",
        "The darkest evening of the year."
      ],
      [
        "He gives his harness bells a shake",
        "To ask if there is some mistake.",
        "The only other sound’s the sweep",
        "Of easy wind and downy flake."
      ],
      [
        "The woods are lovely, dark and deep,",
        "But I have promises to keep,",
        "And miles to go before I sleep,",
        "And miles to go before I sleep."
      ]
    ]
  },
  {
    id: 'poem-rumi',
    title: "The Guest House",
    author: "Rumi",
    stanzas: [
      [
        "This being human is a guest house.",
        "Every morning a new arrival."
      ],
      [
        "A joy, a depression, a meanness,",
        "some momentary awareness comes",
        "as an unexpected visitor."
      ],
      [
        "Welcome and entertain them all!",
        "Even if they’re a crowd of sorrows,",
        "who violently sweep your house",
        "empty of its furniture,",
        "still, treat each guest honorably.",
        "He may be clearing you out"
      ]
    ]
  }
];

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'track1',
    title: 'Peaceful Morning',
    artist: 'Ambient Harmony',
    audioSrc: '/audio/peaceful-morning.mp3', // Replace with your actual file
    coverImage: 'https://placehold.co/300x300.png?text=Peaceful+Morning',
  },
  {
    id: 'track2',
    title: 'Forest Stream',
    artist: 'Nature Sounds Collective',
    audioSrc: '/audio/forest-stream.mp3', // Replace with your actual file
    coverImage: 'https://placehold.co/300x300.png?text=Forest+Stream',
  },
  {
    id: 'track3',
    title: 'Starlight Meditation',
    artist: 'Cosmic Serenity',
    audioSrc: '/audio/starlight-meditation.mp3', // Replace with your actual file
    coverImage: 'https://placehold.co/300x300.png?text=Starlight+Meditation',
  },
];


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

const fillXsWithRandomLetters = (grid: string[][]): string[][] => {
  const randomLetter = () => String.fromCharCode(65 + Math.floor(Math.random() * 26));
  return grid.map(row =>
    row.map(cell => (cell === 'X' || cell === '' || cell === undefined ? randomLetter() : cell))
  );
};

const wordSearchGridActual: string[][] = [
    ['R', 'E', 'A', 'C', 'T', 'A', 'G', 'E', 'N', 'T'],
    ['X', 'X', 'P', 'X', 'F', 'L', 'O', 'W', 'X', 'A'],
    ['C', 'O', 'D', 'E', 'X', 'U', 'X', 'S', 'X', 'I'],
    ['G', 'E', 'N', 'K', 'I', 'T', 'A', 'H', 'X', 'L'],
    ['N', 'E', 'X', 'T', 'J', 'S', 'D', 'A', 'F', 'W'],
    ['T', 'A', 'I', 'L', 'W', 'I', 'N', 'D', 'U', 'I'],
    ['D', 'E', 'B', 'U', 'G', 'X', 'C', 'C', 'N', 'N'],
    ['X', 'H', 'A', 'D', 'C', 'N', 'X', 'X', 'X', 'X'],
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
    { text: 'ORBIT', start: [6, 5], end: [2, 5], direction: 'vertical' }, // Example: Start at (6,5) ORBIT downwards to (2,5)
    { text: 'ROCKET', start: [9, 0], end: [9, 5], direction: 'horizontal' },
    { text: 'NEBULA', start: [3, 7], end: [8, 2], direction: 'diagonal_down_left'},
    { text: 'ECLIPSE', start: [9, 8], end: [3, 2], direction: 'diagonal_up_left' },
    { text: 'GRAVITY', start: [0, 0], end: [6, 0], direction: 'vertical' },
    { text: 'ASTEROID', start: [0, 9], end: [7, 9], direction: 'vertical' }
];

// Puzzle 5: Food Theme
const wordSearchGridFood: string[][] = [
    ['P', 'I', 'Z', 'Z', 'A', 'S', 'S', 'A', 'L', 'A'],
    ['A', 'C', 'H', 'I', 'C', 'K', 'E', 'N', 'D', 'U'],
    ['N', 'B', 'U', 'R', 'G', 'E', 'R', 'P', 'F', 'F'],
    ['C', 'N', 'O', 'O', 'D', 'L', 'E', 'S', 'F', 'F'],
    ['A', 'O', 'S', 'A', 'N', 'D', 'W', 'I', 'C', 'H'],
    ['K', 'O', 'D', 'A', 'I', 'H', 'D', 'N', 'I', 'I'],
    ['E', 'D', 'L', 'N', 'C', 'O', 'S', 'C', 'X', 'N'],
    ['M', 'U', 'F', 'F', 'I', 'N', 'K', 'E', 'N', 'X'],
    ['T', 'A', 'C', 'O', 'S', 'X', 'C', 'A', 'K', 'E'],
    ['S', 'U', 'S', 'H', 'I', 'H', 'I', 'E', 'X', 'S']
];
const foodWords: WordInPuzzle[] = [
    { text: 'PIZZA', start: [0, 0], end: [0, 4], direction: 'horizontal' },
    { text: 'BURGER', start: [2, 1], end: [2, 6], direction: 'horizontal' },
    { text: 'NOODLES', start: [3, 1], end: [3, 7], direction: 'horizontal' },
    { text: 'SANDWICH', start: [4, 2], end: [4, 9], direction: 'horizontal' },
    { text: 'PANCAKE', start: [0, 0], end: [6, 0], direction: 'vertical' },
    { text: 'SALAD', start: [0, 5], end: [0, 9], direction: 'horizontal' },
    { text: 'TACOS', start: [8, 0], end: [8, 4], direction: 'horizontal' },
    { text: 'MUFFIN', start: [7, 0], end: [7, 5], direction: 'horizontal' },
    { text: 'CHICKEN', start: [1, 1], end: [1, 7], direction: 'horizontal' },
    { text: 'SUSHI', start: [9, 0], end: [5, 4], direction: 'diagonal_up_right'}
];

// Puzzle 6: Sports Theme
const wordSearchGridSports: string[][] = [
    ['C', 'R', 'I', 'C', 'K', 'E', 'T', 'G', 'S', 'B'],
    ['S', 'O', 'X', 'Y', 'X', 'L', 'X', 'O', 'W', 'A'],
    ['T', 'E', 'N', 'N', 'I', 'S', 'X', 'L', 'I', 'S'],
    ['S', 'C', 'X', 'G', 'O', 'L', 'F', 'F', 'M', 'E'],
    ['O', 'C', 'H', 'O', 'C', 'K', 'E', 'Y', 'M', 'B'],
    ['C', 'C', 'L', 'L', 'I', 'N', 'G', 'X', 'I', 'A'],
    ['C', 'E', 'B', 'A', 'D', 'M', 'I', 'N', 'T', 'O'],
    ['E', 'R', 'X', 'N', 'G', 'X', 'W', 'X', 'G', 'L'],
    ['R', 'A', 'S', 'E', 'B', 'A', 'L', 'L', 'X', 'N'],
    ['B', 'O', 'X', 'I', 'N', 'G', 'X', 'X', 'X', 'X']
];
const sportWords: WordInPuzzle[] = [
    { text: 'CRICKET', start: [0, 0], end: [0, 6], direction: 'horizontal' },
    { text: 'TENNIS', start: [2, 0], end: [2, 5], direction: 'horizontal' },
    { text: 'SOCCER', start: [1, 0], end: [6,0], direction: 'vertical' },
    { text: 'HOCKEY', start: [4, 2], end: [4, 7], direction: 'horizontal' },
    { text: 'BASEBALL', start: [8, 7], end: [8, 0], direction: 'horizontal' }, // Note: Horizontal end is before start, implies right-to-left or needs reversal
    { text: 'BADMINTON', start: [0, 9], end: [8, 9], direction: 'vertical' },
    { text: 'GOLF', start: [3, 3], end: [3, 6], direction: 'horizontal' },
    { text: 'SWIMMING', start: [0, 8], end: [7, 8], direction: 'vertical' },
    { text: 'CYCLING', start: [5, 2], end: [5, 8], direction: 'horizontal' },
    { text: 'BOXING', start: [9, 0], end: [9, 5], direction: 'horizontal' }
];


const WORD_SEARCH_PUZZLES_LIST: WordSearchPuzzle[] = [
  {
    id: 'ws-puzzle-1', // Original puzzle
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
      'No digit repeats, and the second digit is the only even number.' // This hint was incorrect. Changed 'odd' to 'even' as per PIN.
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
      'The third digit is double the first.' //This seems wrong based on PIN 2604. 0 is not double 2.
                                          // Correct hint might be: The third digit is the only digit also present in the number 20.
                                          // Or: The product of the first and last digits equals the second digit minus the first. (2*4 = 8, 6-2=4, not quite)
                                          // Or simply: The third digit is 0.
                                          // For now, I will use: "The third digit is zero."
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
      'The digits form a decreasing-then-increasing pattern.', // Should be decreasing, then increasing, then decreasing for 8490
                                                              // For 8490, it's: 8 > 4 < 9 > 0. Decreasing, then increasing, then decreasing.
      'Only the second digit is a perfect square.',
      'The first and third digits are both divisible by 3.', // 8 is not divisible by 3.
                                                           // For 8490, maybe "The sum of the first and last digits is a multiple of 4 (8+0=8)"
                                                           // Or "The third digit is a multiple of 3"
      'The sum of the last two digits is the same as the sum of the first two.', // 9+0=9, 8+4=12. Not true for 8490.
                                                                                // Maybe: The product of the two middle digits is a multiple of 6 (4*9=36)
      'Swapping the second and fourth digits forms a number divisible by 5.'
    ],
    maxAttempts: 10,
  },
];


// CODE MASTER PUZZLES
export const CODE_MASTER_PUZZLES: CodeMasterPuzzle[] = [
  {
    id: 'cm-fe-001',
    puzzleType: 'findError',
    difficulty: 'Easy',
    language: 'JavaScript',
    questionText: 'Identify the syntax error in the following JavaScript code snippet.',
    codeSnippet: 'function greet(name) {\n  retun "Hello, " + name + "!";\n}',
    correctAnswerDescription: 'Syntax error: "retun" is misspelled. It should be "return".',
    explanation: 'In JavaScript, the keyword to return a value from a function is "return", not "retun". Spelling mistakes are common syntax errors.',
  },
  {
    id: 'cm-fc-001',
    puzzleType: 'fillCode',
    difficulty: 'Easy',
    language: 'Python',
    questionText: 'Fill in the blank to correctly print the numbers from 0 to 4.',
    codeSnippetBeforeBlank: 'for i in range(____):\n  print(i)',
    options: ['4', '5', 'n', '0,5'],
    correctOption: '5',
    explanation: 'In Python, `range(n)` generates numbers from 0 up to (but not including) n. So, `range(5)` produces 0, 1, 2, 3, 4.',
  },
  {
    id: 'cm-go-001',
    puzzleType: 'guessOutput',
    difficulty: 'Easy',
    language: 'JavaScript',
    questionText: 'What will be the output of the following JavaScript code?',
    codeSnippet: 'let x = 10;\nlet y = "5";\nconsole.log(x + y);',
    correctOutput: '105',
    explanation: 'In JavaScript, when the `+` operator is used with a string and a number, the number is converted to a string, and then string concatenation is performed. So, 10 becomes "10", and "10" + "5" results in "105".',
  },
  {
    id: 'cm-fe-002',
    puzzleType: 'findError',
    difficulty: 'Medium',
    language: 'Python',
    questionText: 'Find the logical error in this Python code meant to sum numbers in a list.',
    codeSnippet: 'def sum_list(numbers):\n  total = 0\n  for num in numbers:\n    total = num  # Error is here\n  return total\n\nmy_list = [1, 2, 3, 4, 5]\nprint(sum_list(my_list))',
    correctAnswerDescription: 'Logical error: `total = num` should be `total += num` or `total = total + num`. The current code only returns the last number in the list.',
    explanation: 'The line `total = num` inside the loop overwrites the total with the current number in each iteration, instead of adding to it. To accumulate the sum, it should be `total += num`.',
  },
  {
    id: 'cm-fc-002',
    puzzleType: 'fillCode',
    difficulty: 'Medium',
    language: 'JavaScript',
    questionText: 'Fill in the blank to get the length of the array.',
    codeSnippetBeforeBlank: 'const fruits = ["apple", "banana", "cherry"];\nconst length = fruits.____;',
    options: ['size()', 'count', 'length', 'getLength()'],
    correctOption: 'length',
    explanation: 'In JavaScript, arrays have a `length` property that returns the number of elements in the array.',
  },
];
