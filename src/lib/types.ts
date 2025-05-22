import type { LucideIcon } from 'lucide-react';

export interface Game {
  id: string;
  name: string;
  description: string;
  iconHint: string; // For data-ai-hint on placeholder image
  path: string;
  lucideIcon: LucideIcon;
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
