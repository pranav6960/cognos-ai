
// src/app/modules/page.tsx
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, Zap, TrendingUp, Smile, BotMessageSquare } from 'lucide-react';

export default function ModulesPage() {
  return (
    <AppLayout>
      <PageTitle>Welcome to Cognos!</PageTitle>
      <p className="mb-12 text-lg text-muted-foreground max-w-2xl">
        Choose a path to enhance your mental well-being. Engage your mind or find tranquility.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Link href="/mind-games" className="group">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Brain className="h-12 w-12 text-primary" />
                <TrendingUp className="h-8 w-8 text-accent opacity-70 group-hover:opacity-100 transition-opacity" />
              </div>
              <CardTitle className="text-2xl font-semibold">Mind Games</CardTitle>
              <CardDescription className="text-base">
                Challenge your intellect, improve cognitive skills, and track your progress.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>Chess Puzzles</li>
                <li>Sudoku</li>
                <li>Word Connect</li>
                <li>Code Master</li>
                <li>Crack the Pin</li>
              </ul>
            </CardContent>
            <div className="p-6 pt-0">
              <Button className="w-full text-lg py-6 group-hover:bg-primary/90 transition-colors">
                Explore Mind Games
              </Button>
            </div>
          </Card>
        </Link>

        <Link href="/stress-relief" className="group">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Smile className="h-12 w-12 text-primary" />
                <Zap className="h-8 w-8 text-accent opacity-70 group-hover:opacity-100 transition-opacity" />
              </div>
              <CardTitle className="text-2xl font-semibold">Stress Relief</CardTitle>
              <CardDescription className="text-base">
                Find calm, relax your mind, and unleash your creativity.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
               <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>Yoga Breathing</li>
                <li>Words of Affirmation</li>
                <li>Soothing Music</li>
                <li>Poem Reading</li>
                <li>AI Image Creator</li>
                <li>AI Chat Friend</li>
              </ul>
            </CardContent>
             <div className="p-6 pt-0">
              <Button className="w-full text-lg py-6 group-hover:bg-primary/90 transition-colors">
                Discover Stress Relief
              </Button>
            </div>
          </Card>
        </Link>
      </div>
    </AppLayout>
  );
}
