
'use server';

/**
 * @fileOverview A Genkit flow for generating short stories with AI.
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
      You are an expert creative writer who writes short stories in multiple languages.
      A user has provided a single word or short prompt: "{{prompt}}".
      The user wants a short, imaginative story, in the {{language}} language.

      You MUST write the story and the title strictly in the user's chosen language: {{language}}.
      The story should be short, around 4-6 paragraphs.
      The response must be structured according to the JSON schema.

      Word/Prompt: "{{prompt}}"
      Language: {{language}}
    `;

    const { output } = await ai.generate({
      prompt: prompt,
      input: {
        prompt: input.prompt,
        language: input.language,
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

export async function generateStory(
  input: StoryGeneratorInput
): Promise<StoryGeneratorOutput> {
  return storyGeneratorFlow(input);
}
