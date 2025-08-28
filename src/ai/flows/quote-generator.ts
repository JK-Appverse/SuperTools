'use server';

/**
 * @fileOverview A Genkit flow for generating quotes.
 */

import { ai } from '@/ai/genkit';
import {
  QuoteGeneratorInput,
  QuoteGeneratorInputSchema,
  QuoteGeneratorOutput,
  QuoteGeneratorOutputSchema,
} from './quote-generator.schema';

const quoteGeneratorFlow = ai.defineFlow(
  {
    name: 'quoteGeneratorFlow',
    inputSchema: QuoteGeneratorInputSchema,
    outputSchema: QuoteGeneratorOutputSchema,
  },
  async (input) => {
    const prompt = `Generate a short, impactful quote about ${input.topic} in ${input.language || 'English'}. The quote should be original. Also, provide a fictional author name and a single emoji that represents the theme of the quote.`;

    const { output } = await ai.generate({
      prompt: prompt,
      output: {
        schema: QuoteGeneratorOutputSchema,
      },
      config: {
        temperature: 0.9,
      },
    });

    return output!;
  }
);

export async function generateQuote(input: QuoteGeneratorInput): Promise<QuoteGeneratorOutput> {
  return quoteGeneratorFlow(input);
}
