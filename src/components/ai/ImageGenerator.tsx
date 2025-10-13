// src/components/ai/ImageGenerator.tsx
"use client";

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Wand2, Image as ImageIcon, AlertCircle, Loader2 } from "lucide-react";
import { handleGenerateImageAction } from '@/app/stress-relief/ai-image-generator/actions';
import { cn } from '@/lib/utils';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Image
        </>
      )}
    </Button>
  );
}

export default function ImageGenerator() {
  const initialState = { imageDataUri: undefined, error: undefined, fieldErrors: undefined };
  const [state, formAction] = useActionState(handleGenerateImageAction, initialState);
  const { pending } = useFormStatus();


  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center text-2xl">
          <Wand2 className="mr-3 h-7 w-7 text-primary" />
          AI Image Creator
        </CardTitle>
        <CardDescription>
          Describe the image you want to create, and let AI bring it to life.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="prompt" className="text-base">Image Prompt</Label>
            <Input
              id="prompt"
              name="prompt"
              placeholder="e.g., A serene landscape with a crystal blue lake and snowy mountains"
              className="text-base py-3 px-4"
              disabled={pending}
            />
            {state?.fieldErrors?.prompt && (
              <p className="text-sm text-destructive mt-1">{state.fieldErrors.prompt.join(', ')}</p>
            )}
          </div>

          {state?.error && !state.fieldErrors && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          <div className="mt-6 border rounded-lg overflow-hidden shadow-md aspect-square relative bg-muted">
            {pending && !state?.imageDataUri && (
                <div className="absolute inset-0 flex items-center justify-center bg-background/50">
                     <div className="w-full h-full bg-muted animate-pulse"></div>
                     <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                        <p className="text-lg font-semibold text-foreground">Generating your masterpiece...</p>
                        <p className="text-sm text-muted-foreground">This can take a moment.</p>
                    </div>
                </div>
            )}
            
            {!pending && state?.imageDataUri && (
                <Image
                    src={state.imageDataUri}
                    alt="Generated AI Image"
                    layout="fill"
                    objectFit="contain"
                    className="transition-all duration-700 ease-in-out"
                    onLoad={(e) => {
                        const img = e.target as HTMLImageElement;
                        img.classList.remove('blur-xl', 'scale-110');
                        img.classList.add('blur-0', 'scale-100');
                    }}
                    // Start with blur and slightly zoomed in for the effect
                    initial={{ blur: 'xl', scale: 1.1 }}
                />
            )}

            {!pending && !state?.imageDataUri && (
                 <div className="absolute inset-0 flex items-center justify-center p-12 text-center bg-muted/50">
                    <div className="flex flex-col items-center">
                        <ImageIcon className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">Your generated image will appear here.</p>
                    </div>
                </div>
            )}
        </div>


        </CardContent>
        <CardFooter className="border-t pt-6">
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
