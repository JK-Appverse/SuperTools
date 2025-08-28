/**
 * @fileOverview Schema and types for the joke generator flow.
 */
import { z } from 'genkit';

export const JokeGeneratorInputSchema = z.object({
  language: z.string().optional().describe('The language for the generated joke (e.g., "English", "Hindi"). Defaults to English if not provided.'),
});
export type JokeGeneratorInput = z.infer<typeof JokeGeneratorInputSchema>;

export const JokeGeneratorOutputSchema = z.object({
  joke: z.string().describe('The generated joke.'),
});
export type JokeGeneratorOutput = z.infer<typeof JokeGeneratorOutputSchema>;
