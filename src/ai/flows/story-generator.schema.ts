
/**
 * @fileOverview Schema and types for the AI story generator flow.
 */
import { z } from 'genkit';

export const StoryGeneratorInputSchema = z.object({
  prompt: z.string().describe("The user's word or starting idea for the story."),
  language: z.string().optional().describe('The language for the story (e.g., "English", "Hindi"). Defaults to English.'),
});
export type StoryGeneratorInput = z.infer<typeof StoryGeneratorInputSchema>;

export const StoryGeneratorOutputSchema = z.object({
  title: z.string().describe('The generated title for the story.'),
  story: z.string().describe('The full generated story text.'),
});
export type StoryGeneratorOutput = z.infer<typeof StoryGeneratorOutputSchema>;
