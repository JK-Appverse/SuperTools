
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
    const prompt = `
      You are a master storyteller. A user wants a story.
      Their prompt is: "{{prompt}}".
      The genre is: {{genre}}.
      The desired length is: {{length}}.

      Write a captivating story based on these details. The story should have a clear beginning, middle, and end.
      Give it an interesting title.
      Ensure the response is structured according to the provided JSON schema.
    `;

    const { output } = await ai.generate({
      prompt: prompt,
      input: {
        prompt: input.prompt,
        genre: input.genre,
        length: input.length,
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
