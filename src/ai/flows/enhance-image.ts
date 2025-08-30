
'use server';

/**
 * @fileOverview AI-powered image and document enhancer flow.
 *
 * This file defines a Genkit flow for enhancing images and documents using AI.
 * It can enhance quality, remove backgrounds, and other tasks.
 *
 * @exports enhanceImage - The main function to process an image.
 * @exports EnhanceImageInput - The input type for the enhanceImage function.
 * @exports EnhanceImageOutput - The output type for the enhanceImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceImageInputSchema = z.object({
  imageUri: z
    .string()
    .describe(
      "The image to enhance, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
    ),
  task: z.enum(['enhance', 'remove_bg']).optional().describe('The specific task to perform. "enhance" improves quality, "remove_bg" removes the background.')
});
export type EnhanceImageInput = z.infer<typeof EnhanceImageInputSchema>;

const EnhanceImageOutputSchema = z.object({
  enhancedImageUri: z
    .string()
    .describe('The processed image as a data URI.'),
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

    let promptText;
    switch (input.task) {
        case 'remove_bg':
            promptText = "Remove the background from this image. The main subject should be perfectly isolated. The output must be a transparent PNG."
            break;
        case 'enhance':
        default:
            promptText = 'Enhance this image, increasing its resolution and sharpness. The result should be a clear and detailed image.';
            break;
    }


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
      throw new Error('Image processing failed to return an image.');
    }

    return { enhancedImageUri: media.url };
  }
);
