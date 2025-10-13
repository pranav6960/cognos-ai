// src/app/stress-relief/ai-chat-friend/actions.ts
'use server';

import { empatheticChat, type EmpatheticChatInput } from '@/ai/flows/empathetic-chat-flow';
import { z } from 'zod';
import type { ChatMessage } from '@/lib/types';

const InputSchema = z.object({
  message: z.string().min(1, { message: "Message cannot be empty." }).max(2000, { message: "Message is too long."}),
  history: z.string().optional(), // JSON string of ChatMessage[]
});

export async function handleSendMessageAction(
  prevState: any,
  formData: FormData
): Promise<{ aiResponse?: string; error?: string; fieldErrors?: Record<string, string[]> }> {
  const validatedFields = InputSchema.safeParse({
    message: formData.get('message'),
    history: formData.get('history'),
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid input.",
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { message: userMessage, history: historyJson } = validatedFields.data;
  
  let conversationHistory: ChatMessage[] = [];
  if (historyJson) {
    try {
      conversationHistory = JSON.parse(historyJson);
    } catch (e) {
      console.error("Error parsing conversation history:", e);
      return { error: "Could not process conversation history." };
    }
  }

  const flowInput: EmpatheticChatInput = {
    userMessage,
    conversationHistory,
  };

  try {
    const result = await empatheticChat(flowInput);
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
