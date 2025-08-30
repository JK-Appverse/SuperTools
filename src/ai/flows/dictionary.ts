'use server';

/**
 * @fileOverview An AI-powered dictionary flow.
 */

import { ai } from '@/ai/genkit';
import {
  DictionaryInput,
  DictionaryInputSchema,
  DictionaryOutput,
  DictionaryOutputSchema,
} from './dictionary.schema';


const dictionaryPrompt = ai.definePrompt({
  name: 'dictionaryPrompt',
  input: { schema: DictionaryInputSchema },
  output: { schema: DictionaryOutputSchema },
  prompt: `
    You are an expert lexicographer. A user wants to know the definition of a word.
    The user's word is: "{{word}}".
    
    Please provide the following information for the word:
    1.  The word itself.
    2.  The primary part of speech (e.g., Noun, Verb, Adjective).
    3.  A clear and concise definition.
    4.  A simple example sentence that clearly demonstrates the word's meaning.

    If the word does not exist, return an error or a clear "not found" message in the definition field.
    The response must be in English.
    Structure the response according to the provided JSON schema.
  `,
  config: {
    temperature: 0.2, // Be factual
  },
});


const dictionaryFlow = ai.defineFlow(
  {
    name: 'dictionaryFlow',
    inputSchema: DictionaryInputSchema,
    outputSchema: DictionaryOutputSchema,
  },
  async (input) => {
    const { output } = await dictionaryPrompt(input);
    return output!;
  }
);


export async function getDefinition(
  input: DictionaryInput
): Promise<DictionaryOutput> {
  return dictionaryFlow(input);
}
