
/**
 * @fileOverview Schema and types for the AI Story Generator flow.
 */
import { z } from 'genkit';

export const StoryGeneratorInputSchema = z.object({
  prompt: z.string().describe('The user-provided word or topic for the story.'),
  language: z.string().describe('The language for the story.'),
});
export type StoryGeneratorInput = z.infer<typeof StoryGeneratorInputSchema>;

export const StoryGeneratorOutputSchema = z.object({
  title: z.string().describe('The title of the generated story in the specified language.'),
  story: z.string().describe('The full generated story in the specified language.'),
});
export type StoryGeneratorOutput = z.infer<typeof StoryGeneratorOutputSchema>;
