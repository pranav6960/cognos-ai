// src/app/leaderboard/page.tsx
"use client";

import { useMemo } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Crown, TrendingUp, UserCircle2, Loader2, AlertTriangle } from "lucide-react";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { useFirestoreQueryData } from "@tanstack-query-firebase/react";
import { useFirestore } from "@/lib/firebase/provider"; // Import the useFirestore hook
import type { UserScore, AppUser } from '@/lib/types';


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
    const firestore = useFirestore(); // Get firestore instance from the provider

    const firestoreQuery = useMemo(() => {
        if (!firestore) return null; // Return null if firestore is not available yet
        return query(
            collection(firestore, "users"),
            orderBy("score", "desc"),
            limit(10) // Fetch top 10 users
        );
    }, [firestore]);

    const { data: users, isLoading, error } = useFirestoreQueryData<AppUser>(
        ['leaderboardUsers'],
        firestoreQuery,
        {
            subscribe: true, // This enables real-time updates
            idField: 'id',
            enabled: !!firestoreQuery, // Only run the query when it's not null
        }
    );

    const scores: UserScore[] = useMemo(() => {
        if (!users) return [];
        return users.map((user, index) => ({
            id: user.uid,
            rank: index + 1,
            name: user.displayName || 'Anonymous',
            avatarUrl: user.avatarUrl || undefined,
            score: user.score,
        }));
    }, [users]);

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
    if (isLoading || !firestore) {
        return <div className="flex justify-center items-center py-10"><Loader2 className="h-8 w-8 animate-spin mr-2"/> Loading Leaderboard...</div>;
    }
    if (error) {
        return <div className="flex justify-center items-center py-10 text-destructive"><AlertTriangle className="h-8 w-8 mr-2"/> Error: {error.message}</div>;
    }
     if (!scores || scores.length === 0) {
      return <div className="text-center py-10 text-muted-foreground">The leaderboard is empty. Play some games to get on the board!</div>;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="md:col-span-1">
                {winner && <TopPlayerCard player={winner} period="Overall" />}
            </div>
            <Card className="md:col-span-2">
                <CardHeader>
                    <CardTitle className="flex items-center"><TrendingUp className="mr-2 h-6 w-6 text-primary"/>Top Players</CardTitle>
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
      <p className="mb-8 text-lg text-muted-foreground max-w-2xl">
        See who's topping the charts in Mind Games! Scores are updated in real-time.
      </p>
      {/* For now, we only have one "overall" leaderboard. Tabs can be added back later for daily/weekly. */}
      {renderContent()}
    </AppLayout>
  );
}
