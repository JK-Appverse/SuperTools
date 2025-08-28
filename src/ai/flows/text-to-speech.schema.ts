/**
 * @fileOverview Schema and types for the text-to-speech flow.
 */
import { z } from 'genkit';

export const TextToSpeechOutputSchema = z.object({
  audioDataUri: z.string().describe('The generated audio as a data URI.'),
});
export type TextToSpeechOutput = z.infer<typeof TextToSpeechOutputSchema>;
