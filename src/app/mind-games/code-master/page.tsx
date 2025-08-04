// src/app/mind-games/code-master/page.tsx
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { CODE_MASTER_PUZZLES, MIND_GAMES } from '@/lib/constants';
import type { CodeMasterPuzzle, FindErrorPuzzle, FillCodePuzzle, GuessOutputPuzzle } from '@/lib/types';
import { ArrowLeft, CheckCircle, XCircle, Lightbulb, RefreshCw, Terminal, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { updateUserScore } from '@/lib/firebase/actions';

export default function CodeMasterPage() {
  const { toast } = useToast();
  const [puzzles, setPuzzles] = useState<CodeMasterPuzzle[]>([]);
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [currentPuzzle, setCurrentPuzzle] = useState<CodeMasterPuzzle | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [selectedOption, setSelectedOption] = useState('');
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const gameInfo = MIND_GAMES.find(g => g.id === 'code-master');

  useEffect(() => {
    // Shuffle puzzles or take them in order
    const shuffledPuzzles = [...CODE_MASTER_PUZZLES].sort(() => Math.random() - 0.5);
    setPuzzles(shuffledPuzzles);
    setCurrentPuzzle(shuffledPuzzles[0] || null);
    startNewGame(shuffledPuzzles);
  }, []);

  useEffect(() => {
    if (puzzles.length > 0) {
      setCurrentPuzzle(puzzles[currentPuzzleIndex] || null);
    }
  }, [currentPuzzleIndex, puzzles]);

  const startNewGame = (currentPuzzles: CodeMasterPuzzle[]) => {
    setCurrentPuzzleIndex(0);
    setCurrentPuzzle(currentPuzzles[0] || null);
    setScore(0);
    setQuizCompleted(false);
    resetAnswerStates();
  };

  const resetAnswerStates = () => {
    setUserAnswer('');
    setSelectedOption('');
    setShowFeedback(false);
    setIsCorrect(null);
  };

  const handleAnswerSubmit = async () => {
    if (!currentPuzzle || showFeedback) return;

    let correct = false;
    let answerToCheck = '';

    switch (currentPuzzle.puzzleType) {
      case 'findError':
        answerToCheck = userAnswer.trim();
        // For simplicity, we'll do a case-insensitive partial match for error descriptions.
        // A more robust system might involve keywords or specific error codes.
        correct = (currentPuzzle as FindErrorPuzzle).correctAnswerDescription.toLowerCase().includes(answerToCheck.toLowerCase()) && answerToCheck !== '';
        break;
      case 'fillCode':
        answerToCheck = selectedOption;
        correct = (currentPuzzle as FillCodePuzzle).correctOption === answerToCheck;
        break;
      case 'guessOutput':
        answerToCheck = userAnswer.trim();
        correct = (currentPuzzle as GuessOutputPuzzle).correctOutput.trim() === answerToCheck;
        break;
    }

    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore(prevScore => prevScore + 1);
      const result = await updateUserScore();
      if(result.success){
        toast({
            title: "Correct!",
            description: "Great job! You earned 10 points.",
            variant: "default",
        });
      } else {
        toast({ title: "Score Error", description: result.error, variant: "destructive" });
      }
    } else {
      toast({
        title: "Incorrect",
        description: `Keep trying! The explanation might help.`,
        variant: "destructive",
      });
    }
  };

  const handleNextPuzzle = () => {
    if (currentPuzzleIndex < puzzles.length - 1) {
      setCurrentPuzzleIndex(prevIndex => prevIndex + 1);
      resetAnswerStates();
    } else {
      setQuizCompleted(true);
      toast({
        title: "Quiz Completed!",
        description: `You scored ${score} out of ${puzzles.length}.`,
        duration: 5000,
      });
    }
  };

  const handleRestartQuiz = () => {
     const shuffledPuzzles = [...CODE_MASTER_PUZZLES].sort(() => Math.random() - 0.5);
    setPuzzles(shuffledPuzzles);
    startNewGame(shuffledPuzzles);
  };

  if (!gameInfo) {
    return <AppLayout><PageTitle>Error</PageTitle><p>Code Master game information not found.</p></AppLayout>;
  }

  if (!currentPuzzle && !quizCompleted) {
    return <AppLayout><PageTitle>{gameInfo.name}</PageTitle><p>Loading puzzles...</p></AppLayout>;
  }

  const progressPercentage = puzzles.length > 0 ? ((currentPuzzleIndex + 1) / puzzles.length) * 100 : 0;

  const renderPuzzleContent = () => {
    if (!currentPuzzle) return null;

    const baseInfo = (
      <>
        <p className="text-sm text-muted-foreground">Language: {currentPuzzle.language} - Difficulty: {currentPuzzle.difficulty}</p>
        <p className="text-lg font-semibold my-3">{currentPuzzle.questionText}</p>
        {currentPuzzle.codeSnippet && (
          <pre className="bg-muted p-4 rounded-md text-sm overflow-x-auto mb-4 whitespace-pre-wrap font-mono">
            <code>{currentPuzzle.codeSnippet}</code>
          </pre>
        )}
      </>
    );

    switch (currentPuzzle.puzzleType) {
      case 'findError':
        return (
          <>
            {baseInfo}
            <Label htmlFor="findErrorAnswer">Describe the error or provide the corrected line:</Label>
            <Textarea
              id="findErrorAnswer"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="e.g., Missing semicolon at line 2, or console.log('corrected');"
              className="min-h-[100px] font-mono"
              disabled={showFeedback}
            />
          </>
        );
      case 'fillCode':
        const fillPuzzle = currentPuzzle as FillCodePuzzle;
        return (
          <>
            {baseInfo}
            <pre className="bg-muted p-4 rounded-md text-sm overflow-x-auto mb-4 whitespace-pre-wrap font-mono">
              <code>
                {fillPuzzle.codeSnippetBeforeBlank}
                <span className="bg-primary/20 text-primary font-bold p-1 rounded mx-1"> ______ </span>
                {fillPuzzle.codeSnippetAfterBlank}
              </code>
            </pre>
            <RadioGroup
              onValueChange={setSelectedOption}
              value={selectedOption}
              disabled={showFeedback}
            >
              {fillPuzzle.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="font-mono">{option}</Label>
                </div>
              ))}
            </RadioGroup>
          </>
        );
      case 'guessOutput':
        return (
          <>
            {baseInfo}
            <Label htmlFor="guessOutputAnswer">What is the output?</Label>
            <Input
              id="guessOutputAnswer"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Enter the exact output"
              className="font-mono"
              disabled={showFeedback}
            />
          </>
        );
      default:
        return <p>Unknown puzzle type.</p>;
    }
  };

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

      {!quizCompleted && currentPuzzle && (
        <Card className="w-full max-w-2xl mx-auto shadow-lg">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center">
                <Terminal className="mr-2 h-6 w-6 text-primary" />
                Puzzle {currentPuzzleIndex + 1} of {puzzles.length}
              </CardTitle>
              <span className="text-lg font-semibold text-primary">Score: {score}</span>
            </div>
            <Progress value={progressPercentage} className="w-full mt-2" />
          </CardHeader>
          <CardContent className="space-y-4">
            {renderPuzzleContent()}
          </CardContent>
          <CardFooter className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t pt-6">
            {!showFeedback ? (
              <Button onClick={handleAnswerSubmit} className="w-full sm:w-auto">
                Submit Answer
              </Button>
            ) : (
              <Button onClick={handleNextPuzzle} className="w-full sm:w-auto">
                Next Puzzle <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
            {showFeedback && (
              <div className={cn(
                "w-full p-4 rounded-md text-center",
                isCorrect ? "bg-green-500/10 text-green-700" : "bg-red-500/10 text-red-700"
              )}>
                <div className="flex items-center justify-center mb-2">
                  {isCorrect ? <CheckCircle className="mr-2 h-6 w-6" /> : <XCircle className="mr-2 h-6 w-6" />}
                  <span className="font-semibold text-lg">{isCorrect ? "Correct!" : "Incorrect!"}</span>
                </div>
                <p className="text-sm">{currentPuzzle.explanation}</p>
              </div>
            )}
          </CardFooter>
        </Card>
      )}

      {quizCompleted && (
        <Card className="w-full max-w-lg mx-auto text-center shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center justify-center text-3xl">
              <Lightbulb className="mr-3 h-10 w-10 text-yellow-500" />
              Quiz Completed!
            </CardTitle>
            <CardDescription className="text-lg">
              You've tackled all the coding puzzles.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-5xl font-bold text-primary">
              {score} / {puzzles.length}
            </p>
            <p className="text-xl text-muted-foreground">
              {score === puzzles.length ? "Excellent! You're a Code Master!" : 
               score >= puzzles.length / 2 ? "Great job! Solid coding knowledge." :
               "Good effort! Keep practicing those coding skills!"}
            </p>
            <Button onClick={handleRestartQuiz} size="lg" className="text-lg py-3">
              <RefreshCw className="mr-2 h-5 w-5" /> Play Again
            </Button>
          </CardContent>
        </Card>
      )}
    </AppLayout>
  );
}

// Need to import Input component for GuessOutput
import { Input } from "@/components/ui/input";
import { ArrowRight } from 'lucide-react'; // Added for Next Puzzle button
