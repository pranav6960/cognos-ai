// src/app/mind-games/geography-quiz/page.tsx
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import GeographyQuizDisplay from '@/components/games/GeographyQuizDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { GEOGRAPHY_QUESTIONS, MIND_GAMES } from '@/lib/constants';
import type { GeographyQuestion } from '@/lib/types';
import { ArrowLeft, CheckCircle, XCircle, RotateCcw, Trophy, Flag } from 'lucide-react';

const TOTAL_QUESTIONS_TO_ASK = GEOGRAPHY_QUESTIONS.length; // Use all available questions

export default function GeographyQuizPage() {
  const { toast } = useToast();
  const [questions, setQuestions] = useState<GeographyQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const gameInfo = MIND_GAMES.find(g => g.id === 'geography-quiz');

  useEffect(() => {
    // Shuffle questions for variety if desired, or take first N for consistency
    // For now, we'll take them in order.
    setQuestions(GEOGRAPHY_QUESTIONS.slice(0, TOTAL_QUESTIONS_TO_ASK));
    startNewGame();
  }, []);
  
  const startNewGame = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizCompleted(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
     // Optional: Reshuffle questions if you want a new order each time
    setQuestions(GEOGRAPHY_QUESTIONS.slice(0, TOTAL_QUESTIONS_TO_ASK).sort(() => Math.random() - 0.5)); 
  };


  const handleAnswerSelect = (option: string) => {
    if (quizCompleted || selectedAnswer) return; // Prevent multiple answers or answering after quiz ends

    setSelectedAnswer(option);
    const currentQuestion = questions[currentQuestionIndex];
    const correct = option === currentQuestion.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setScore((prevScore) => prevScore + 1);
      toast({
        title: "Correct!",
        description: `Good job! You earned a point.`,
        variant: "default",
        duration: 1500,
      });
    } else {
      toast({
        title: "Incorrect",
        description: `The correct answer was ${currentQuestion.correctAnswer}.`,
        variant: "destructive",
        duration: 2000,
      });
    }

    // Move to next question or end quiz after a short delay
    setTimeout(() => {
      setSelectedAnswer(null);
      setIsCorrect(null);
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
      } else {
        setQuizCompleted(true);
        // TODO: Award leaderboard points if applicable
        toast({
            title: "Quiz Completed!",
            description: `You scored ${score + (correct ? 1 : 0)} out of ${questions.length}.`, // score might not be updated yet
            duration: 5000,
        });
      }
    }, correct ? 1500 : 2000);
  };
  
  const handleRestartQuiz = () => {
    startNewGame();
  };

  if (!gameInfo) {
    return (
      <AppLayout>
        <PageTitle>Error</PageTitle>
        <p>Geography Quiz game information not found.</p>
      </AppLayout>
    );
  }

  if (questions.length === 0 && !quizCompleted) {
    return (
      <AppLayout>
        <PageTitle>{gameInfo.name}</PageTitle>
        <p>Loading questions...</p>
      </AppLayout>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progressPercentage = questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0;

  return (
    <AppLayout>
      <div className="mb-6">
        <Button asChild variant="outline" size="sm">
          <Link href="/mind-games">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Mind Games
          </Link>
        </Button>
      </div>
      
      <PageTitle>{gameInfo.name}</PageTitle>

      {!quizCompleted && currentQuestion && (
        <div className="space-y-8">
           <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center justify-between">
                    <span>Score: {score} / {questions.length}</span>
                    <Flag className="h-6 w-6 text-primary"/>
                </CardTitle>
            </CardHeader>
            <CardContent>
                 <Progress value={progressPercentage} className="w-full mb-4" />
                 <GeographyQuizDisplay
                    question={currentQuestion}
                    onAnswerSelect={handleAnswerSelect}
                    questionNumber={currentQuestionIndex + 1}
                    totalQuestions={questions.length}
                  />
            </CardContent>
          </Card>
        </div>
      )}

      {quizCompleted && (
        <Card className="w-full max-w-lg mx-auto text-center shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center justify-center text-3xl">
              <Trophy className="mr-3 h-10 w-10 text-yellow-500" />
              Quiz Completed!
            </CardTitle>
            <CardDescription className="text-lg">
              You've finished all the flag questions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-5xl font-bold text-primary">
              {score} / {questions.length}
            </p>
            <p className="text-xl text-muted-foreground">
              {score === questions.length ? "Perfect score! You're a flag expert!" : 
               score >= questions.length / 2 ? "Great job! You know your flags!" :
               "Good effort! Keep learning those flags!"}
            </p>
            <Button onClick={handleRestartQuiz} size="lg" className="text-lg py-3">
              <RotateCcw className="mr-2 h-5 w-5" /> Play Again
            </Button>
            {/* TODO: Add logic to award points to leaderboard */}
            <p className="text-sm text-muted-foreground">Each correct answer helps your leaderboard standing (feature coming soon!).</p>
          </CardContent>
        </Card>
      )}
    </AppLayout>
  );
}
