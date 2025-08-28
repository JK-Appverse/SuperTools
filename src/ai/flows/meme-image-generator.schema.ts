/**
 * @fileOverview Schema and types for the meme image generator flow.
 */
import { z } from 'genkit';

export const MemeImageGeneratorInputSchema = z.object({
  prompt: z.string().describe('The text prompt for generating the meme image.'),
});
export type MemeImageGeneratorInput = z.infer<typeof MemeImageGeneratorInputSchema>;

export const MemeImageGeneratorOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated meme image as a data URI.'),
});
export type MemeImageGeneratorOutput = z.infer<typeof MemeImageGeneratorOutputSchema>;
