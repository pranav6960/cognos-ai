// src/app/stress-relief/page.tsx
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import GameCard from '@/components/shared/GameCard'; // Reusing GameCard for activities
import { STRESS_RELIEF_ACTIVITIES } from '@/lib/constants';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Heart } from "lucide-react";

export default function StressReliefPage() {
  return (
    <AppLayout>
      <PageTitle>Stress Relief Activities</PageTitle>
      <Alert className="mb-8 bg-accent/10 border-accent/30">
        <Heart className="h-5 w-5 text-accent" />
        <AlertTitle className="text-accent font-semibold">Find Your Calm</AlertTitle>
        <AlertDescription className="text-accent/80">
          Explore these activities to relax, unwind, and rejuvenate your mind.
        </AlertDescription>
      </Alert>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {STRESS_RELIEF_ACTIVITIES.map((activity) => (
          <GameCard
            key={activity.id}
            name={activity.name}
            description={activity.description}
            iconHint={activity.iconHint}
            path={activity.path}
            lucideIcon={activity.lucideIcon}
            coverImagePath={activity.coverImagePath} // Pass the cover image path
          />
        ))}
      </div>
    </AppLayout>
  );
}
