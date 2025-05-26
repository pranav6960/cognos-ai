// src/app/stress-relief/poem-reading/page.tsx
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { POEMS, STRESS_RELIEF_ACTIVITIES } from '@/lib/constants';
import type { Poem } from '@/lib/types';
import { ArrowLeft, ChevronLeft, ChevronRight, BookOpenText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const poemContainerVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

const lineVariants = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
};

export default function PoemReadingPage() {
  const [currentPoemIndex, setCurrentPoemIndex] = useState(0);
  const currentPoem = POEMS[currentPoemIndex];
  const activityInfo = STRESS_RELIEF_ACTIVITIES.find(a => a.id === 'poem-reading');

  const handleNextPoem = () => {
    setCurrentPoemIndex((prevIndex) => (prevIndex + 1) % POEMS.length);
  };

  const handlePreviousPoem = () => {
    setCurrentPoemIndex((prevIndex) => (prevIndex - 1 + POEMS.length) % POEMS.length);
  };

  if (!activityInfo) {
    return (
      <AppLayout>
        <PageTitle>Error</PageTitle>
        <p>Poem Reading activity information not found.</p>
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
      
      <PageTitle>{activityInfo.name}</PageTitle>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <Card className="flex-grow w-full lg:max-w-3xl shadow-xl bg-card/80 backdrop-blur-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPoem.id}
              variants={poemContainerVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl font-serif text-primary tracking-tight">
                  {currentPoem.title}
                </CardTitle>
                <CardDescription className="text-lg italic text-muted-foreground">
                  by {currentPoem.author}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <motion.div 
                  className="space-y-6"
                  variants={{ animate: { transition: { staggerChildren: 0.07 } } }}
                  initial="initial"
                  animate="animate"
                >
                  {currentPoem.stanzas.map((stanza, stanzaIndex) => (
                    <div key={stanzaIndex} className="space-y-1">
                      {stanza.map((line, lineIndex) => (
                        <motion.p
                          key={lineIndex}
                          variants={lineVariants}
                          className="text-lg leading-relaxed text-foreground/90"
                          style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                        >
                          {line}
                        </motion.p>
                      ))}
                    </div>
                  ))}
                </motion.div>
              </CardContent>
            </motion.div>
          </AnimatePresence>
        </Card>

        <Card className="w-full lg:w-72 sticky top-24 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BookOpenText className="mr-2 h-6 w-6 text-primary" />
              Navigation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <p className="text-sm text-muted-foreground">
              Poem {currentPoemIndex + 1} of {POEMS.length}
            </p>
            <Button onClick={handlePreviousPoem} variant="outline" className="w-full">
              <ChevronLeft className="mr-2 h-5 w-5" /> Previous Poem
            </Button>
            <Button onClick={handleNextPoem} variant="outline" className="w-full">
              Next Poem <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <p className="text-xs text-muted-foreground pt-2">
              Take a moment to immerse yourself in the beauty of verse.
            </p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
