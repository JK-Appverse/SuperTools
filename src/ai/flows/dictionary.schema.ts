/**
 * @fileOverview Schema and types for the dictionary flow.
 */
import { z } from 'genkit';

export const DictionaryInputSchema = z.object({
  word: z.string().describe('The word to look up in the dictionary.'),
});
export type DictionaryInput = z.infer<typeof DictionaryInputSchema>;

export const DictionaryOutputSchema = z.object({
  word: z.string().describe('The word that was looked up.'),
  partOfSpeech: z.string().describe('The part of speech of the word (e.g., Noun, Verb).'),
  definition: z.object({
    english: z.string().describe('The definition of the word in English.'),
    hindi: z.string().describe('The definition of the word in Hindi.'),
  }),
  hindiMeaning: z.string().describe('The direct meaning of the word in Hindi.'),
  synonyms: z.array(z.string()).describe('A list of synonyms for the word.'),
  antonyms: z.array(z.string()).describe('A list of antonyms for the word.'),
  example: z.string().describe('An example sentence using the word in English.'),
});
export type DictionaryOutput = z.infer<typeof DictionaryOutputSchema>;
