'use server';

/**
 * @fileOverview AI-powered image and document enhancer flow.
 *
 * This file defines a Genkit flow for enhancing images and documents using AI.
 * It takes an image as input, enhances its quality by increasing resolution and
 * sharpness, and attempts to crop it to the document's edges if it is one.
 *
 * @exports enhanceImage - The main function to enhance an image or document.
 * @exports EnhanceImageInput - The input type for the enhanceImage function.
 * @exports EnhanceImageOutput - The output type for the enhanceImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceImageInputSchema = z.object({
  imageUri: z
    .string()
    .describe(
      "The image to enhance, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  isDocument: z.boolean().optional().describe('A flag to indicate if the image is a document, to apply specific enhancements like cropping.')
});
export type EnhanceImageInput = z.infer<typeof EnhanceImageInputSchema>;

const EnhanceImageOutputSchema = z.object({
  enhancedImageUri: z
    .string()
    .describe('The enhanced image as a data URI.'),
});
export type EnhanceImageOutput = z.infer<typeof EnhanceImageOutputSchema>;

export async function enhanceImage(input: EnhanceImageInput): Promise<EnhanceImageOutput> {
  return enhanceImageFlow(input);
}

const enhanceImageFlow = ai.defineFlow(
  {
    name: 'enhanceImageFlow',
    inputSchema: EnhanceImageInputSchema,
    outputSchema: EnhanceImageOutputSchema,
  },
  async (input) => {
    const contentType = input.imageUri.match(/data:(.*);base64,/)?.[1];
    if (!contentType) {
      throw new Error('Could not determine content type from image URI.');
    }

    const promptText = input.isDocument
      ? 'This is an image of a document. Enhance it by making the text sharp and clear, removing shadows, and cropping the image to the document\'s edges. The final image should look like a clean, flat scan.'
      : 'Enhance this image, increasing its resolution and sharpness. The result should be a clear and detailed image.';

    const { media } = await ai.generate({
      prompt: [
        { media: { url: input.imageUri, contentType } },
        { text: promptText },
      ],
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    if (!media?.url) {
      throw new Error('Image enhancement failed to return an image.');
    }

    return { enhancedImageUri: media.url };
  }
);
