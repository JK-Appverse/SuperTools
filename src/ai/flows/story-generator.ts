
'use server';

/**
 * @fileOverview A Genkit flow for generating stories with AI.
 */

import { ai } from '@/ai/genkit';
import {
  StoryGeneratorInput,
  StoryGeneratorInputSchema,
  StoryGeneratorOutput,
  StoryGeneratorOutputSchema,
} from './story-generator.schema';

const storyGeneratorFlow = ai.defineFlow(
  {
    name: 'storyGeneratorFlow',
    inputSchema: StoryGeneratorInputSchema,
    outputSchema: StoryGeneratorOutputSchema,
  },
  async (input) => {
    const promptTemplate = `
      You are a creative writer who specializes in short stories in multiple languages.
      A user has given you a word: "{{prompt}}".
      The user wants a short story in this language: {{language}}.

      Your task is to write a short, imaginative story based on this single word.
      The story must be written strictly in the user's chosen language: {{language}}.
      Give the story an interesting and relevant title, also in the same language.
      Ensure your response is structured exactly according to the provided JSON schema.
    `;

    const { output } = await ai.generate({
      prompt: promptTemplate,
      input: {
        prompt: input.prompt,
        language: input.language || 'English',
      },
      output: {
        schema: StoryGeneratorOutputSchema,
      },
      config: {
        temperature: 0.8,
      },
    });

    return output!;
  }
);

export async function generateStory(input: StoryGeneratorInput): Promise<StoryGeneratorOutput> {
  return storyGeneratorFlow(input);
}
