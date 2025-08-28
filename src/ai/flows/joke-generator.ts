'use server';

/**
 * @fileOverview A Genkit flow for generating jokes.
 */

import { ai } from '@/ai/genkit';
import {
  JokeGeneratorInput,
  JokeGeneratorInputSchema,
  JokeGeneratorOutput,
  JokeGeneratorOutputSchema,
} from './joke-generator.schema';

const jokeGeneratorFlow = ai.defineFlow(
  {
    name: 'jokeGeneratorFlow',
    inputSchema: JokeGeneratorInputSchema,
    outputSchema: JokeGeneratorOutputSchema,
  },
  async (input) => {
    const prompt = `Generate a short, family-friendly joke in ${input.language || 'English'}. The joke should be funny and clever. Only return the joke text.`;

    const { output } = await ai.generate({
      prompt: prompt,
      output: {
        schema: JokeGeneratorOutputSchema,
      },
      config: {
        temperature: 1.0,
      },
    });

    return output!;
  }
);

export async function generateJoke(input: JokeGeneratorInput): Promise<JokeGeneratorOutput> {
  return jokeGeneratorFlow(input);
}
