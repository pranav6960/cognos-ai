
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI()], // Removed explicit apiKey to allow fallback to GOOGLE_API_KEY env var
  model: 'googleai/gemini-2.0-flash',
});

