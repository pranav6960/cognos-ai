// src/app/leaderboard/page.tsx
"use client";

import { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Crown, TrendingUp, UserCircle2 } from "lucide-react";
import type { UserScore } from '@/lib/types';

const mockDailyScores: UserScore[] = [
  { id: '1', rank: 1, name: 'Alice Wonderland', avatarUrl: 'https://placehold.co/40x40.png?text=AW', score: 1250 },
  { id: '2', rank: 2, name: 'Bob The Builder', avatarUrl: 'https://placehold.co/40x40.png?text=BB', score: 1180 },
  { id: '3', rank: 3, name: 'Charlie Brown', avatarUrl: 'https://placehold.co/40x40.png?text=CB', score: 1100 },
  { id: '4', rank: 4, name: 'Diana Prince', score: 1050 },
  { id: '5', rank: 5, name: 'Edward Scissorhands', score: 990 },
];

const mockWeeklyScores: UserScore[] = [
  { id: '1', rank: 1, name: 'Alice Wonderland', avatarUrl: 'https://placehold.co/40x40.png?text=AW', score: 8750 },
  { id: '6', rank: 2, name: 'Fiona Apple', avatarUrl: 'https://placehold.co/40x40.png?text=FA', score: 8600 },
  { id: '3', rank: 3, name: 'Charlie Brown', avatarUrl: 'https://placehold.co/40x40.png?text=CB', score: 8200 },
  { id: '7', rank: 4, name: 'George Jetson', score: 7900 },
  { id: '2', rank: 5, name: 'Bob The Builder', score: 7500 },
];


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
  const [dailyWinner, setDailyWinner] = useState<UserScore | undefined>(undefined);
  const [weeklyWinner, setWeeklyWinner] = useState<UserScore | undefined>(undefined);

  useEffect(() => {
    // Simulate fetching data
    setDailyWinner(mockDailyScores[0]);
    setWeeklyWinner(mockWeeklyScores[0]);
  }, []);


  const renderScoreTable = (scores: UserScore[]) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[80px] text-center">Rank</TableHead>
          <TableHead>Player</TableHead>
          <TableHead className="text-right">Score</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {scores.map((player) => (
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

  return (
    <AppLayout>
      <PageTitle>Leaderboard</PageTitle>
      <p className="mb-8 text-lg text-muted-foreground max-w-2xl">
        See who's topping the charts in Mind Games! Scores are awarded for completed games.
      </p>
      <Tabs defaultValue="daily" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-1/2 mb-6">
          <TabsTrigger value="daily">Daily Leaderboard</TabsTrigger>
          <TabsTrigger value="weekly">Weekly Leaderboard</TabsTrigger>
        </TabsList>
        <TabsContent value="daily">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="md:col-span-1">
              {dailyWinner && <TopPlayerCard player={dailyWinner} period="Daily" />}
            </div>
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center"><TrendingUp className="mr-2 h-6 w-6 text-primary"/>Daily Top Players</CardTitle>
              </CardHeader>
              <CardContent>
                {renderScoreTable(mockDailyScores)}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="weekly">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
             <div className="md:col-span-1">
              {weeklyWinner && <TopPlayerCard player={weeklyWinner} period="Weekly" />}
            </div>
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center"><TrendingUp className="mr-2 h-6 w-6 text-primary"/>Weekly Top Players</CardTitle>
              </CardHeader>
              <CardContent>
                {renderScoreTable(mockWeeklyScores)}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </AppLayout>
  );
}
