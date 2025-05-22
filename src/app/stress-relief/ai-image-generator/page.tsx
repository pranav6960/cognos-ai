// src/app/stress-relief/ai-image-generator/page.tsx
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import ImageGenerator from '@/components/ai/ImageGenerator';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AiImageGeneratorPage() {
  return (
    <AppLayout>
       <div className="mb-6">
        <Button asChild variant="outline" size="sm">
          <Link href="/stress-relief">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Stress Relief Activities
          </Link>
        </Button>
      </div>
      <PageTitle>Create Images with AI</PageTitle>
      <ImageGenerator />
    </AppLayout>
  );
}
