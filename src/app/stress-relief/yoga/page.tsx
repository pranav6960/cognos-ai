
// src/app/stress-relief/yoga/page.tsx
"use client";

import React from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { YOGA_EXERCISES, STRESS_RELIEF_ACTIVITIES } from '@/lib/constants';
import type { YogaExercise } from '@/lib/types';
import { ArrowLeft, AlertTriangle, Info, ListChecks, Repeat } from 'lucide-react';
import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
};

export default function YogaPage() {
  const activityInfo = STRESS_RELIEF_ACTIVITIES.find(a => a.id === 'yoga');

  if (!activityInfo) {
    return (
      <AppLayout>
        <PageTitle>Error</PageTitle>
        <p>Yoga activity information not found.</p>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mb-6">
        <Button asChild variant="outline" size="sm">
          <Link href="/stress-relief">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Stress Relief Activities
          </Link>
        </Button>
      </div>
      
      <motion.div initial="hidden" animate="visible" variants={sectionVariants}>
        <motion.div variants={itemVariants}>
          <PageTitle>{activityInfo.name}</PageTitle>
          <p className="mb-10 text-lg text-muted-foreground max-w-3xl">
            Explore these calming breathing exercises (Pranayama) to find focus, reduce stress, and enhance your well-being.
            Follow the instructions gently and listen to your body.
          </p>
        </motion.div>

        <div className="space-y-8">
          {YOGA_EXERCISES.map((exercise, index) => (
            <motion.div key={exercise.id} variants={itemVariants}>
              <Card className="shadow-lg overflow-hidden bg-card/80 backdrop-blur-sm border-primary/10">
                <CardHeader className="bg-primary/5 p-6">
                  <CardTitle className="text-2xl font-semibold text-primary flex items-center">
                    <span className="text-3xl mr-3">{exercise.emoji}</span>
                    {index + 1}. {exercise.name}
                    {exercise.subtitle && <span className="text-lg text-muted-foreground ml-2 font-normal">{exercise.subtitle}</span>}
                  </CardTitle>
                  <CardDescription className="text-primary/80 text-md pt-1">{exercise.purpose}</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="steps">
                      <AccordionTrigger className="text-lg font-medium text-foreground/90 hover:no-underline">
                        <ListChecks className="mr-2 h-5 w-5 text-accent" /> Steps
                      </AccordionTrigger>
                      <AccordionContent className="pt-3 pl-2">
                        <ul className="list-disc space-y-2 pl-5 text-foreground/80">
                          {exercise.steps.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="repetition">
                      <AccordionTrigger className="text-lg font-medium text-foreground/90 hover:no-underline">
                         <Repeat className="mr-2 h-5 w-5 text-accent" /> Repetition
                      </AccordionTrigger>
                      <AccordionContent className="pt-3 pl-2">
                        <p className="text-foreground/80">{exercise.repetition}</p>
                      </AccordionContent>
                    </AccordionItem>

                    {exercise.warnings && exercise.warnings.length > 0 && (
                      <AccordionItem value="warnings">
                        <AccordionTrigger className="text-lg font-medium text-destructive hover:no-underline">
                          <AlertTriangle className="mr-2 h-5 w-5 text-destructive" /> Warnings
                        </AccordionTrigger>
                        <AccordionContent className="pt-3 pl-2">
                          <ul className="list-disc space-y-1 pl-5 text-destructive/90">
                            {exercise.warnings.map((warning, i) => (
                              <li key={i}>{warning}</li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    {exercise.notes && exercise.notes.length > 0 && (
                       <AccordionItem value="notes">
                        <AccordionTrigger className="text-lg font-medium text-foreground/90 hover:no-underline">
                          <Info className="mr-2 h-5 w-5 text-accent" /> Notes
                        </AccordionTrigger>
                        <AccordionContent className="pt-3 pl-2">
                          <ul className="list-disc space-y-1 pl-5 text-foreground/80">
                            {exercise.notes.map((note, i) => (
                              <li key={i}>{note}</li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    )}
                  </Accordion>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </AppLayout>
  );
}
