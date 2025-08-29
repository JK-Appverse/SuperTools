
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
      You are a master storyteller who writes in multiple languages.
      The user's chosen language is: {{language}}.
      The user's prompt is: "{{prompt}}".
      The story genre should be: {{genre}}.
      The desired length of the story is: {{length}}.

      Write a captivating story based on the user's prompt, strictly in the user's chosen language ({{language}}). The story must have a clear beginning, middle, and end.
      Give the story an interesting and relevant title, also in the same language as the story ({{language}}).
      Ensure your response is structured exactly according to the provided JSON schema.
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
