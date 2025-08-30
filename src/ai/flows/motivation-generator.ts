
'use server';

/**
 * @fileOverview A Genkit flow for generating motivational quotes.
 */

import { ai } from '@/ai/genkit';
import {
  MotivationGeneratorInput,
  MotivationGeneratorInputSchema,
  MotivationGeneratorOutput,
  MotivationGeneratorOutputSchema,
} from './motivation-generator.schema';

const motivationGeneratorFlow = ai.defineFlow(
  {
    name: 'motivationGeneratorFlow',
    inputSchema: MotivationGeneratorInputSchema,
    outputSchema: MotivationGeneratorOutputSchema,
  },
  async (input) => {
    const prompt = `
      Generate a short, impactful, and original motivational quote in ${input.language || 'English'}.
      The quote should be on a random motivational topic such as courage, perseverance, hard work, positivity, or self-belief. Avoid focusing only on dreams.
      Also, provide a fictional author name and a single emoji that represents the theme of the quote (e.g., 💪, 🔥, ✨, 🚀, 💡).
    `;

    const { output } = await ai.generate({
      prompt: prompt,
      output: {
        schema: MotivationGeneratorOutputSchema,
      },
      config: {
        temperature: 0.9,
      },
    });

    return output!;
  }
);

export async function generateMotivation(input: MotivationGeneratorInput): Promise<MotivationGeneratorOutput> {
  return motivationGeneratorFlow(input);
}
