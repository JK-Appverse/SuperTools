/**
 * @fileOverview Schema and types for the wish enhancer flow.
 */
import { z } from 'genkit';

export const WishEnhancerInputSchema = z.object({
  wishText: z.string().describe('The basic wish text to be enhanced (e.g., "Happy Birthday").'),
  tone: z.string().describe('The desired tone for the wish (e.g., "Heart-touching", "Funny", "Formal").'),
  language: z.string().describe('The language for the generated wishes (e.g., "English", "Hindi").'),
});
export type WishEnhancerInput = z.infer<typeof WishEnhancerInputSchema>;

export const WishEnhancerOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of 3-5 enhanced and creative wish suggestions.'),
});
export type WishEnhancerOutput = z.infer<typeof WishEnhancerOutputSchema>;
