/**
 * @fileOverview Schema and types for the quote generator flow.
 */
import { z } from 'genkit';

export const QuoteGeneratorInputSchema = z.object({
  topic: z.string().describe('The topic for the quote.'),
});
export type QuoteGeneratorInput = z.infer<typeof QuoteGeneratorInputSchema>;

export const QuoteGeneratorOutputSchema = z.object({
  quote: z.string().describe('The generated quote.'),
  author: z.string().describe('The author of the quote (can be "Anonymous" or a generated name).'),
});
export type QuoteGeneratorOutput = z.infer<typeof QuoteGeneratorOutputSchema>;
