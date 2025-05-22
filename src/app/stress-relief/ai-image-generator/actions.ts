// src/app/stress-relief/ai-image-generator/actions.ts
'use server';

import { generateImage as genImageFlow, type GenerateImageInput, type GenerateImageOutput } from '@/ai/flows/generate-image';
import { z } from 'zod';

const InputSchema = z.object({
  prompt: z.string().min(1, { message: "Prompt cannot be empty." }).max(1000, { message: "Prompt is too long."}),
});

export async function handleGenerateImageAction(prevState: any, formData: FormData): Promise<{ imageDataUri?: string; error?: string; fieldErrors?: Record<string, string[]> }> {
  const validatedFields = InputSchema.safeParse({
    prompt: formData.get('prompt'),
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid input.",
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const prompt = validatedFields.data.prompt;

  try {
    const result: GenerateImageOutput = await genImageFlow({ prompt });
    if ('imageDataUri' in result && result.imageDataUri) {
      return { imageDataUri: result.imageDataUri };
    }
    return { error: "Failed to generate image. AI did not return image data." };
  } catch (e: any) {
    console.error("Error generating image via flow:", e);
    // Check if the error object has a message property
    const errorMessage = e && typeof e.message === 'string' ? e.message : "An unknown error occurred.";
    return { error: `Failed to generate image: ${errorMessage}` };
  }
}
