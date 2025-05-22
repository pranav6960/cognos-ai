// src/components/games/GeographyQuizDisplay.tsx
"use client";

import type { GeographyQuestion } from '@/lib/types';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

interface GeographyQuizDisplayProps {
  question: GeographyQuestion;
  onAnswerSelect: (selectedOption: string) => void;
  questionNumber: number;
  totalQuestions: number;
}

export default function GeographyQuizDisplay({ question, onAnswerSelect, questionNumber, totalQuestions }: GeographyQuizDisplayProps) {
  if (!question) {
    return (
      <Card className="w-full max-w-lg mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertCircle className="mr-2 h-6 w-6 text-destructive" /> Error
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p>No question data available. Please try again later.</p>
        </CardContent>
      </Card>
    );
  }

  const imageSrc = question.flagImageFileName
    ? `/images/flags/${question.flagImageFileName}`
    : `https://placehold.co/400x250.png`;
  
  const imageAlt = `Flag of ${question.countryName}`;

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg">
      <CardHeader className="text-center">
        <CardTitle>Guess the Flag!</CardTitle>
        <CardDescription>Question {questionNumber} of {totalQuestions}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative w-full h-56 sm:h-64 md:h-72 bg-muted rounded-md overflow-hidden border border-border flex items-center justify-center">
          <Image
            src={imageSrc}
            alt={imageAlt}
            layout="intrinsic"
            width={400}
            height={250}
            objectFit="contain"
            // Only add data-ai-hint if we are using a placeholder
            {...(!question.flagImageFileName && { "data-ai-hint": `${question.flagIconHint} flag` })}
            className="max-h-full max-w-full"
          />
        </div>
        <p className="text-lg text-center font-medium text-foreground">Which country's flag is this?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {question.options.map((option) => (
            <Button
              key={option}
              onClick={() => onAnswerSelect(option)}
              variant="outline"
              className="text-base py-6 w-full justify-center"
              size="lg"
            >
              {option}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
