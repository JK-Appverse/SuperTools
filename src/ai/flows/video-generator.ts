'use server';

/**
 * @fileOverview A Genkit flow for generating video from a text prompt.
 *
 * This file defines a Genkit flow that takes a text prompt and generates a
 * short video using the Veo model.
 *
 * @exports generateVideo - The main function for video generation.
 * @exports GenerateVideoInput - The input type for the generateVideo function.
 * @exports GenerateVideoOutput - The output type for the generateVideo function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { MediaPart } from 'genkit/media';

export const GenerateVideoInputSchema = z.object({
  prompt: z.string().describe('The text prompt to generate the video from.'),
});
export type GenerateVideoInput = z.infer<typeof GenerateVideoInputSchema>;

export const GenerateVideoOutputSchema = z.object({
  videoDataUri: z.string().describe('The generated video as a data URI.'),
});
export type GenerateVideoOutput = z.infer<typeof GenerateVideoOutputSchema>;

async function toBase64(url: string, apiKey: string): Promise<string> {
  const fetch = (await import('node-fetch')).default;
  const response = await fetch(`${url}&key=${apiKey}`);
  if (!response.ok || !response.body) {
    throw new Error(`Failed to download video: ${response.statusText}`);
  }
  const buffer = await response.buffer();
  return buffer.toString('base64');
}

const generateVideoFlow = ai.defineFlow(
  {
    name: 'generateVideoFlow',
    inputSchema: GenerateVideoInputSchema,
    outputSchema: GenerateVideoOutputSchema,
  },
  async (input) => {
    let { operation } = await ai.generate({
      model: 'googleai/veo-2.0-generate-001',
      prompt: input.prompt,
      config: {
        durationSeconds: 5,
        aspectRatio: '16:9',
      },
    });

    if (!operation) {
      throw new Error('Expected the model to return an operation');
    }

    while (!operation.done) {
      await new Promise((resolve) => setTimeout(resolve, 5000));
      operation = await ai.checkOperation(operation);
    }

    if (operation.error) {
      throw new Error('Failed to generate video: ' + operation.error.message);
    }

    const videoPart = operation.output?.message?.content.find(
      (p) => (p as MediaPart).media
    ) as MediaPart | undefined;

    if (!videoPart?.media?.url || !process.env.GEMINI_API_KEY) {
      throw new Error('Failed to find the generated video or API key.');
    }

    const videoBase64 = await toBase64(
      videoPart.media.url,
      process.env.GEMINI_API_KEY
    );

    return {
      videoDataUri: `data:video/mp4;base64,${videoBase64}`,
    };
  }
);

export async function generateVideo(
  input: GenerateVideoInput
): Promise<GenerateVideoOutput> {
  return generateVideoFlow(input);
}
