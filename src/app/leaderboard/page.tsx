// src/app/leaderboard/page.tsx
"use client";

import { useState, useMemo } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Crown, TrendingUp, UserCircle2, Loader2, AlertTriangle, Info } from "lucide-react";
import type { UserScore } from '@/lib/types';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';


const TopPlayerCard = ({ player, period }: { player?: UserScore, period: string }) => {
  if (!player) return null;
  return (
    <Card className="text-center shadow-lg bg-gradient-to-br from-primary/20 to-accent/10">
      <CardHeader>
        <Avatar className="mx-auto h-24 w-24 mb-4 border-4 border-primary">
          <AvatarImage src={player.avatarUrl} alt={player.name} />
          <AvatarFallback>
            {player.name.split(' ').map(n => n[0]).join('').toUpperCase() || <UserCircle2 />}
          </AvatarFallback>
        </Avatar>
        <CardTitle className="text-2xl text-primary flex items-center justify-center">
          <Crown className="mr-2 h-7 w-7 text-yellow-500" /> {player.name}
        </CardTitle>
        <p className="text-muted-foreground">{period} Champion</p>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold text-foreground">{player.score.toLocaleString()}</p>
        <p className="text-muted-foreground">Points</p>
      </CardContent>
    </Card>
  );
};


export default function LeaderboardPage() {
  
  // Mock data for the demo
  const mockScores: UserScore[] = [
      { id: '1', rank: 1, name: 'Dev User', score: 1250, avatarUrl: 'https://placehold.co/100x100.png' },
      { id: '2', rank: 2, name: 'AI Alex', score: 1100, avatarUrl: 'https://placehold.co/100x100.png' },
      { id: '3', rank: 3, name: 'Code Master', score: 980, avatarUrl: 'https://placehold.co/100x100.png' },
      { id: '4', rank: 4, name: 'Zen Zebra', score: 850, avatarUrl: 'https://placehold.co/100x100.png' },
      { id: '5', rank: 5, name: 'React Ranger', score: 720, avatarUrl: 'https://placehold.co/100x100.png' },
  ];

  const [scores] = useState<UserScore[]>(mockScores);
  const winner = scores.length > 0 ? scores[0] : undefined;

  const renderScoreTable = (scoresToRender: UserScore[]) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[80px] text-center">Rank</TableHead>
          <TableHead>Player</TableHead>
          <TableHead className="text-right">Score</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {scoresToRender.map((player) => (
          <TableRow key={player.id} className={player.rank === 1 ? "bg-primary/10" : ""}>
            <TableCell className="font-medium text-center">{player.rank}</TableCell>
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={player.avatarUrl} alt={player.name} />
                  <AvatarFallback>
                    {player.name.split(' ').map(n => n[0]).join('').toUpperCase() || <UserCircle2 />}
                  </AvatarFallback>
                </Avatar>
                <span className="font-medium">{player.name}</span>
              </div>
            </TableCell>
            <TableCell className="text-right font-semibold">{player.score.toLocaleString()}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  const renderContent = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-1">
          {winner && <TopPlayerCard player={winner} period="Overall" />}
        </div>
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center"><TrendingUp className="mr-2 h-6 w-6 text-primary" />Top Players</CardTitle>
          </CardHeader>
          <CardContent>
            {renderScoreTable(scores)}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <AppLayout>
      <PageTitle>Leaderboard</PageTitle>
       <Alert className="mb-8 bg-yellow-500/10 border-yellow-500/30 text-yellow-700 dark:text-yellow-400">
        <Info className="h-5 w-5" />
        <AlertTitle className="font-semibold">Demo Mode</AlertTitle>
        <AlertDescription>
          The leaderboard is currently showing static data. Real-time scoring is disabled for this demo.
        </AlertDescription>
      </Alert>
      <p className="mb-8 text-lg text-muted-foreground max-w-2xl">
        See who's topping the charts in Mind Games! Scores are updated in real-time.
      </p>
      {renderContent()}
    </AppLayout>
  );
}
