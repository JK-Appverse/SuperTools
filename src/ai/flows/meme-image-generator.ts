'use server';

/**
 * @fileOverview A Genkit flow for generating meme images.
 */

import { ai } from '@/ai/genkit';
import {
  MemeImageGeneratorInput,
  MemeImageGeneratorInputSchema,
  MemeImageGeneratorOutput,
  MemeImageGeneratorOutputSchema,
} from './meme-image-generator.schema';

const memeImageGeneratorFlow = ai.defineFlow(
  {
    name: 'memeImageGeneratorFlow',
    inputSchema: MemeImageGeneratorInputSchema,
    outputSchema: MemeImageGeneratorOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `A funny meme-style image for the prompt: "${input.prompt}". The image should be photographic, funny, and suitable for a meme.`,
    });

    if (!media?.url) {
      throw new Error('Image generation failed to return an image.');
    }

    return {
      imageUrl: media.url,
    };
  }
);

export async function generateMemeImage(input: MemeImageGeneratorInput): Promise<MemeImageGeneratorOutput> {
  return memeImageGeneratorFlow(input);
}
