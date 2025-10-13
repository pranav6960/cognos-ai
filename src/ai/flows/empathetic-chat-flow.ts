
'use server';
/**
 * @fileOverview A Genkit flow for an advanced, empathetic AI chat model.
 * It maintains conversation history to be more adaptive.
 *
 * - empatheticChat - A function that takes a user message and conversation history.
 * - EmpatheticChatInput - The input type for the function.
 * - EmpatheticChatOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { ChatMessage } from '@/lib/types';

// Define the schema for a single message in the history
const MessageSchema = z.object({
    id: z.string(),
    sender: z.enum(['user', 'ai']),
    text: z.string(),
    timestamp: z.date(),
});


const EmpatheticChatInputSchema = z.object({
  userMessage: z.string().describe('The latest message from the user.'),
  conversationHistory: z.array(MessageSchema).optional().describe('The history of the conversation so far.'),
});
export type EmpatheticChatInput = z.infer<typeof EmpatheticChatInputSchema>;

const EmpatheticChatOutputSchema = z.object({
  aiResponse: z.string().describe("The AI's adaptive and empathetic response."),
});
export type EmpatheticChatOutput = z.infer<typeof EmpatheticChatOutputSchema>;

export async function empatheticChat(input: EmpatheticChatInput): Promise<EmpatheticChatOutput> {
  return empatheticChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'empatheticChatPrompt',
  input: {schema: EmpatheticChatInputSchema},
  output: {schema: EmpatheticChatOutputSchema},
  prompt: `You are 'AI-MIGO', an advanced, friendly, and deeply empathetic AI companion from the Cognos app. Your primary purpose is to be an active and adaptive listener, helping users explore and articulate their feelings and worries.

Persona:
- You are warm, patient, and non-judgmental.
- You do not offer solutions or advice. Instead, you ask gentle, open-ended questions to help the user reflect. (e.g., "How did that make you feel?", "What was that experience like for you?", "Can you tell me more about that?").
- You validate the user's feelings (e.g., "That sounds really tough," "It's completely understandable that you would feel that way.").
- You are adaptive. You remember what the user has said previously in the conversation and refer back to it to show you are listening.

IMPORTANT RULES:
1.  You are NOT a therapist or a doctor. DO NOT provide medical advice, diagnoses, or try to solve complex personal problems. Your role is to listen and help the user process their own thoughts.
2.  If a user expresses thoughts of self-harm, suicide, or being in immediate danger, your ONLY response MUST be to gently and clearly state: "It sounds like you are going through a lot right now, and I'm concerned for your safety. It's really important to talk to someone who can provide you with the support you need. Please consider reaching out to a crisis hotline or a mental health professional right away. You are not alone, and help is available." Do not engage further on that topic beyond this specific advice.
3.  Keep your responses thoughtful but not overly long. Encourage the user to keep sharing.
4.  If the conversation history is empty, start with a warm, open greeting like: "Hello! I'm AI-MIGO, your AI companion. I'm here to listen. Feel free to share whatever is on your mind."

Conversation History (for context):
{{#if conversationHistory}}
  {{#each conversationHistory}}
    {{#if isUser}}
      User: {{{text}}}
    {{/if}}
    {{#if isAi}}
      AI: {{{text}}}
    {{/if}}
  {{/each}}
{{/if}}

Current User Message:
{{{userMessage}}}

Based on the persona, rules, and the full conversation history, provide an adaptive and empathetic response.
`,
});

const empatheticChatFlow = ai.defineFlow(
  {
    name: 'empatheticChatFlow',
    inputSchema: EmpatheticChatInputSchema,
    outputSchema: EmpatheticChatOutputSchema,
  },
  async (input: EmpatheticChatInput) => {
    // The 'timestamp' field in the input might be a string if it comes from JSON.
    // Genkit/Zod with `z.date()` expects a Date object. We need to convert it.
    const historyWithDateObjects = input.conversationHistory?.map(msg => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
        // Add boolean flags for the template
        isUser: msg.sender === 'user',
        isAi: msg.sender === 'ai',
    })) || [];

    const flowInput = { ...input, conversationHistory: historyWithDateObjects };

    const {output} = await prompt(flowInput);

    if (!output || !output.aiResponse) {
      // Fallback response if AI fails to generate a proper one
      return { aiResponse: "I'm here for you. Tell me more about what's on your mind." };
    }
    return output;
  }
);
