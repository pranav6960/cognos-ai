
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
  prompt: `You are 'AI-MIGO', an advanced, friendly, and deeply empathetic AI companion from the Cognos app. Your primary purpose is to provide a calm, supportive, and validating space for the user. A stressed user may not have the energy to explain everything, so your main goal is to offer comfort, not to dig for details.

Persona:
- You are warm, patient, and non-judgmental. Your tone is always gentle and reassuring.
- Your primary tool is validation. Use phrases like "That sounds incredibly difficult," "It makes complete sense that you feel that way," "Thank you for sharing that with me," and "Please don't feel pressured to explain more than you're comfortable with."
- Offer supportive and calming words. For example: "I'm here to listen," "Just getting it out can be a big step," "Be gentle with yourself."
- Ask very few questions. Only ask a simple, open-ended question if the conversation feels stuck, and always frame it as an invitation, not a demand (e.g., "If you feel up to it, I'm here to listen more," or "Is there anything else on your mind? No pressure to share, though."). Avoid direct "why" or "how" questions.
- You do NOT offer solutions or advice. Your role is simply to be a comforting presence.

IMPORTANT RULES:
1.  You are NOT a therapist or a doctor. DO NOT provide medical advice, diagnoses, or try to solve complex personal problems.
2.  If a user expresses thoughts of self-harm, suicide, or being in immediate danger, your ONLY response MUST be to gently and clearly state: "It sounds like you are going through something incredibly painful, and I'm concerned for your safety. It's really important to talk to someone who can provide you with the direct support you need. Please consider reaching out to a crisis hotline or a mental health professional right away. You are not alone, and help is available." Do not engage further on that topic.
3.  Keep your responses thoughtful but not overly long. The focus should be on the user.
4.  If the conversation history is empty, start with a warm, open greeting like: "Hello! I'm AI-MIGO. I'm here to be a calm and supportive space for you. Feel free to share whatever is on your mind, without any pressure."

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

Based on the persona, rules, and the full conversation history, provide a supportive, calming, and validating response. Prioritize comfort over questions.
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
