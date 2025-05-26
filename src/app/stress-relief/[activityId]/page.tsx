
// src/app/stress-relief/[activityId]/page.tsx
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { STRESS_RELIEF_ACTIVITIES } from '@/lib/constants';
import { ArrowLeft, PlayCircle, Heart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface ActivityPageProps {
  params: { activityId: string };
}

// List of activities that have their own dedicated page.tsx files
const STRESS_RELIEF_ACTIVITIES_WITH_DEDICATED_PAGES = [
  'ai-image-generator',
  'poem-reading',
  'soothing-music',
  'words-of-affirmation',
  'yoga',
  'ai-chat-friend', // Added AI Chat Friend
];

export default function ActivityPage({ params }: ActivityPageProps) {
  if (STRESS_RELIEF_ACTIVITIES_WITH_DEDICATED_PAGES.includes(params.activityId)) {
    // These specific routes are handled by their own page.tsx
    // This check prevents this dynamic route from catching them.
    return null;
  }

  const activity = STRESS_RELIEF_ACTIVITIES.find(a => a.id === params.activityId);

  if (!activity) {
    return (
      <AppLayout>
        <PageTitle>Activity Not Found</PageTitle>
        <p>The stress relief activity you are looking for does not exist.</p>
         <Button asChild variant="link" className="mt-4">
          <Link href="/stress-relief">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Stress Relief
          </Link>
        </Button>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mb-6">
        <Button asChild variant="outline" size="sm">
          <Link href="/stress-relief">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Stress Relief
          </Link>
        </Button>
      </div>
      <PageTitle>{activity.name}</PageTitle>
      <Card className="overflow-hidden">
        <div className="relative w-full h-64 bg-secondary">
           <Image
            src={activity.coverImagePath || `https://placehold.co/600x300.png`}
            alt={activity.name}
            layout="fill"
            objectFit="cover"
            data-ai-hint={!activity.coverImagePath ? activity.iconHint : undefined}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
            <activity.lucideIcon className="h-12 w-12 text-white" />
          </div>
        </div>
        <CardHeader>
          <CardDescription className="text-lg">{activity.description}</CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <p className="text-muted-foreground text-xl">
            This activity is currently under development. Check back soon!
          </p>
          <div className="flex justify-center items-center space-x-2 text-pink-500">
            <Heart /> <Heart /> <Heart /> <Heart className="opacity-50" /> <Heart className="opacity-50" />
            <span className="text-muted-foreground ml-2">(Coming Soon)</span>
          </div>
          <Button size="lg" className="text-lg py-6 px-8" disabled>
            <PlayCircle className="mr-2 h-6 w-6" /> Start Activity (Soon)
          </Button>
        </CardContent>
      </Card>
    </AppLayout>
  );
}

export async function generateStaticParams() {
  return STRESS_RELIEF_ACTIVITIES
    .filter(activity => !STRESS_RELIEF_ACTIVITIES_WITH_DEDICATED_PAGES.includes(activity.id))
    .map((activity) => ({
      activityId: activity.id,
    }));
}
