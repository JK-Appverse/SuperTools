// This file uses server-side code.
'use server';

/**
 * @fileOverview AI-powered image enhancer flow.
 *
 * This file defines a Genkit flow for enhancing images using AI. It takes a
 * low-resolution or poor-quality image as input and enhances its quality by
 * increasing resolution and sharpness.
 *
 * @exports enhanceImage - The main function to enhance an image.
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

const enhanceImagePrompt = ai.definePrompt({
  name: 'enhanceImagePrompt',
  input: {schema: z.object({ 
    imageUri: EnhanceImageInputSchema.shape.imageUri,
    contentType: z.string().describe('The content type of the image.'),
  })},
  output: {schema: EnhanceImageOutputSchema},
  prompt: [
    {
      media: {url: '{{imageUri}}', contentType: '{{contentType}}'},
    },
    {
      text: 'Enhance this image, increasing its resolution and sharpness. The result should be a clear and detailed image.'
    }
  ],
  model: 'googleai/gemini-2.0-flash-preview-image-generation',
  config: {
    responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
  },
});

const enhanceImageFlow = ai.defineFlow(
  {
    name: 'enhanceImageFlow',
    inputSchema: EnhanceImageInputSchema,
    outputSchema: EnhanceImageOutputSchema,
  },
  async input => {
    const contentType = input.imageUri.match(/data:(.*);base64,/)?.[1];
    if (!contentType) {
      throw new Error('Could not determine content type from image URI.');
    }
    
    const {media} = await enhanceImagePrompt({
        ...input,
        contentType
    });
    return {enhancedImageUri: media.url!};
  }
);
