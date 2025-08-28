/**
 * @fileOverview Schema and types for the quote generator flow.
 */
import { z } from 'genkit';

export const QuoteGeneratorInputSchema = z.object({
  topic: z.string().describe('The topic for the quote.'),
  language: z.string().optional().describe('The language for the generated quote (e.g., "English", "Spanish"). Defaults to English if not provided.'),
});
export type QuoteGeneratorInput = z.infer<typeof QuoteGeneratorInputSchema>;

export const QuoteGeneratorOutputSchema = z.object({
  quote: z.string().describe('The generated quote.'),
  author: z.string().describe('The author of the quote (can be "Anonymous" or a generated name).'),
  emoji: z.string().describe('A single emoji that represents the emotion or theme of the quote.'),
});
export type QuoteGeneratorOutput = z.infer<typeof QuoteGeneratorOutputSchema>;
