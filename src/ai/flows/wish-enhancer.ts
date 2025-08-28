'use server';

/**
 * @fileOverview A Genkit flow for enhancing wishes to be more creative and heart-touching.
 */

import { ai } from '@/ai/genkit';
import {
  WishEnhancerInput,
  WishEnhancerInputSchema,
  WishEnhancerOutput,
  WishEnhancerOutputSchema,
} from './wish-enhancer.schema';

const wishEnhancerFlow = ai.defineFlow(
  {
    name: 'wishEnhancerFlow',
    inputSchema: WishEnhancerInputSchema,
    outputSchema: WishEnhancerOutputSchema,
  },
  async (input) => {
    const prompt = `
      You are a creative writer who specializes in crafting beautiful and impactful messages.
      A user wants to say "{{wishText}}" but in a better way.

      Your task is to generate 3 to 5 creative, original, and heart-touching alternative messages for the user's wish.
      The tone of the messages should be: {{tone}}.
      The language of the messages must be: {{language}}.

      Do not add any introductory text or explanations. Only return the suggestions.
      Format the response according to the provided schema.
    `;

    const { output } = await ai.generate({
      prompt: prompt,
      input: {
        wishText: input.wishText,
        tone: input.tone,
        language: input.language,
      },
      output: {
        schema: WishEnhancerOutputSchema,
      },
      config: {
        temperature: 0.8,
      },
    });

    return output!;
  }
);

export async function enhanceWish(
  input: WishEnhancerInput
): Promise<WishEnhancerOutput> {
  return wishEnhancerFlow(input);
}
