'use server';

/**
 * @fileOverview A Genkit flow for translating text.
 *
 * This file defines a Genkit flow that translates a given text into a
 * specified target language using an AI model.
 *
 * @exports translateText - The main function for text translation.
 */

import { ai } from '@/ai/genkit';
import {
  TranslateTextInput,
  TranslateTextInputSchema,
  TranslateTextOutput,
  TranslateTextOutputSchema,
} from './translate-text.schema';

const translateTextFlow = ai.defineFlow(
  {
    name: 'translateTextFlow',
    inputSchema: TranslateTextInputSchema,
    outputSchema: TranslateTextOutputSchema,
  },
  async (input) => {
    const prompt = `Translate the following text to ${input.targetLanguage}. Only provide the translated text, without any additional explanations or context.

Text to translate:
"${input.text}"
`;

    const { text } = await ai.generate({
      prompt: prompt,
      config: {
        // Higher temperature for more creative/natural translations
        temperature: 0.7,
      },
    });

    return {
      translatedText: text,
    };
  }
);

export async function translateText(input: TranslateTextInput): Promise<TranslateTextOutput> {
  return translateTextFlow(input);
}
