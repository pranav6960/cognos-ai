// src/app/stress-relief/words-of-affirmation/page.tsx
"use client";

import React from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AFFIRMATIONS, STRESS_RELIEF_ACTIVITIES } from '@/lib/constants';
import type { Affirmation } from '@/lib/types';
import { ArrowLeft, Sparkles, Quote } from 'lucide-react'; // Added Quote as it's used for the activity
import { motion, AnimatePresence } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
};

export default function WordsOfAffirmationPage() {
  const activityInfo = STRESS_RELIEF_ACTIVITIES.find(a => a.id === 'words-of-affirmation');

  const groupedAffirmations: Record<string, Affirmation[]> = AFFIRMATIONS.reduce((acc, affirmation) => {
    (acc[affirmation.category] = acc[affirmation.category] || []).push(affirmation);
    return acc;
  }, {} as Record<string, Affirmation[]>);

  if (!activityInfo) {
    return (
      <AppLayout>
        <PageTitle>Error</PageTitle>
        <p>Words of Affirmation activity information not found.</p>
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
      <p className="mb-10 text-lg text-muted-foreground max-w-2xl">
        Take a moment to read these affirmations. Let them sink in and uplift your spirit.
      </p>

      <AnimatePresence>
        {Object.entries(groupedAffirmations).map(([category, affirmationsList]) => (
          <motion.section
            key={category}
            className="mb-12"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <motion.h2 
              className="text-2xl font-semibold text-primary mb-6 flex items-center"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <activityInfo.lucideIcon className="mr-3 h-7 w-7 text-accent" /> 
              {category}
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {affirmationsList.map((affirmation) => (
                <motion.div key={affirmation.id} variants={cardVariants}>
                  <Card className="h-full shadow-lg bg-card/70 backdrop-blur-sm border-primary/20 flex items-center justify-center p-2 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:ring-2 hover:ring-sky-400 hover:ring-offset-2 hover:ring-offset-background">
                    <CardContent className="pt-6 text-center">
                      <p className="text-xl font-medium leading-relaxed text-foreground/90" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                        {affirmation.text}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>
        ))}
      </AnimatePresence>
    </AppLayout>
  );
}
