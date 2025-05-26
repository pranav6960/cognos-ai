
// src/app/stress-relief/ai-chat-friend/actions.ts
'use server';

import { chatWithFriend, type ChatWithFriendInput, type ChatWithFriendOutput } from '@/ai/flows/chat-with-friend-flow';
import { z } from 'zod';

const InputSchema = z.object({
  message: z.string().min(1, { message: "Message cannot be empty." }).max(2000, { message: "Message is too long."}),
});

export async function handleSendMessageAction(
  prevState: any,
  formData: FormData
): Promise<{ aiResponse?: string; error?: string; fieldErrors?: Record<string, string[]> }> {
  const validatedFields = InputSchema.safeParse({
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid input.",
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const userMessage = validatedFields.data.message;

  try {
    const result: ChatWithFriendOutput = await chatWithFriend({ userMessage });
    if (result.aiResponse) {
      return { aiResponse: result.aiResponse };
    }
    return { error: "AI friend didn't have a response this time. Please try again." };
  } catch (e: any) {
    console.error("Error sending message to AI friend flow:", e);
    const errorMessage = e && typeof e.message === 'string' ? e.message : "An unknown error occurred while talking to the AI friend.";
    return { error: `Error: ${errorMessage}` };
  }
}
