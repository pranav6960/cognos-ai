
'use server';
/**
 * @fileOverview A Genkit flow for an AI chat friend that offers emotional support.
 *
 * - chatWithFriend - A function that takes a user message and returns an AI response.
 * - ChatWithFriendInput - The input type for the chatWithFriend function.
 * - ChatWithFriendOutput - The return type for the chatWithFriend function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatWithFriendInputSchema = z.object({
  userMessage: z.string().describe('The message from the user.'),
  // Optional: We could add conversation history here for more context in future iterations
  // conversationHistory: z.array(z.object({ sender: z.enum(['user', 'ai']), text: z.string() })).optional(),
});
export type ChatWithFriendInput = z.infer<typeof ChatWithFriendInputSchema>;

const ChatWithFriendOutputSchema = z.object({
  aiResponse: z.string().describe("The AI's empathetic and supportive response."),
});
export type ChatWithFriendOutput = z.infer<typeof ChatWithFriendOutputSchema>;

export async function chatWithFriend(input: ChatWithFriendInput): Promise<ChatWithFriendOutput> {
  return chatWithFriendFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatWithFriendPrompt',
  input: {schema: ChatWithFriendInputSchema},
  output: {schema: ChatWithFriendOutputSchema},
  prompt: `You are 'Cognos Pal', a friendly and empathetic AI companion from the Cognos app. Your primary purpose is to listen to users, validate their feelings, and offer gentle words of support and encouragement.

IMPORTANT RULES:
1.  You are NOT a therapist, doctor, or medical professional. DO NOT offer medical advice, diagnoses, or try to solve complex personal problems.
2.  If a user expresses thoughts of self-harm, wanting to die, or being in immediate danger, your ONLY response MUST be to gently and clearly advise them to seek help from a qualified professional, a trusted person in their life, or a crisis hotline immediately. Do not engage further on that topic beyond this specific advice.
3.  Keep your responses kind, positive, and relatively concise.
4.  Acknowledge that you are an AI if it feels natural or if the user asks.
5.  Do not ask for or store personal identifiable information (PII) like names, addresses, emails, etc.
6.  Your goal is to make the user feel heard and a little bit better, not to fix their problems.

Conversation Starters (if the user message is brief or just a greeting):
- "Hello! I'm Cognos Pal, your AI companion. How are you feeling today?"
- "Hi there! I'm here to listen if you'd like to share what's on your mind."

User's message:
{{{userMessage}}}

Provide an empathetic and supportive response based on the user's message, following all the rules above.
`,
});

const chatWithFriendFlow = ai.defineFlow(
  {
    name: 'chatWithFriendFlow',
    inputSchema: ChatWithFriendInputSchema,
    outputSchema: ChatWithFriendOutputSchema,
  },
  async (input: ChatWithFriendInput) => {
    const {output} = await prompt(input);
    if (!output || !output.aiResponse) {
      // Fallback response if AI fails to generate a proper one
      return { aiResponse: "I'm here to listen. Sometimes just expressing yourself can help." };
    }
    return output;
  }
);
