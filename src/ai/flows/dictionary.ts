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
    You are an expert lexicographer and translator. A user wants to know the definition of an English word.
    The user's word is: "{{word}}".
    
    Please provide the following information for the word:
    1.  The word itself.
    2.  The primary part of speech (e.g., Noun, Verb, Adjective).
    3.  A clear and concise definition in English.
    4.  The same definition, translated accurately into Hindi.
    5.  The direct meaning of the word in Hindi (e.g., for 'happy', provide 'खुश').
    6.  A list of 3-5 common synonyms in English.
    7.  A list of 3-5 common antonyms in English.
    8.  A simple example sentence in English that clearly demonstrates the word's meaning.

    If the word does not exist, return an error or a clear "not found" message in the English definition field and leave other fields empty.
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
