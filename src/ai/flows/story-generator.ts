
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
      You are a master storyteller. A user wants a story in {{language}}.
      Their prompt is: "{{prompt}}".
      The genre is: {{genre}}.
      The desired length is: {{length}}.

      Write a captivating story in the requested language, based on the user's prompt. The story should have a clear beginning, middle, and end.
      Give it an interesting title in the same language.
      Ensure the response is structured according to the provided JSON schema.
    `;

    const { output } = await ai.generate({
      prompt: promptTemplate,
      input: {
        prompt: input.prompt,
        genre: input.genre,
        length: input.length,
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
