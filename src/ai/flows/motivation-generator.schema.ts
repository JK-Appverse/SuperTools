/**
 * @fileOverview Schema and types for the motivation generator flow.
 */
import { z } from 'genkit';

export const MotivationGeneratorInputSchema = z.object({
  language: z.string().optional().describe('The language for the generated quote (e.g., "English", "Spanish"). Defaults to English if not provided.'),
});
export type MotivationGeneratorInput = z.infer<typeof MotivationGeneratorInputSchema>;

export const MotivationGeneratorOutputSchema = z.object({
  quote: z.string().describe('The generated motivational quote.'),
  author: z.string().describe('The author of the quote (can be "Anonymous" or a generated name).'),
  emoji: z.string().describe('A single emoji that represents the theme of the quote.'),
});
export type MotivationGeneratorOutput = z.infer<typeof MotivationGeneratorOutputSchema>;
