
'use server';

/**
 * @fileOverview An AI-powered helper that answers questions from text or images.
 */

import { ai } from '@/ai/genkit';
import {
  HomeworkHelperInput,
  HomeworkHelperInputSchema,
  HomeworkHelperOutput,
  HomeworkHelperOutputSchema,
} from './homework-helper.schema';

const homeworkHelperFlow = ai.defineFlow(
  {
    name: 'homeworkHelperFlow',
    inputSchema: HomeworkHelperInputSchema,
    outputSchema: HomeworkHelperOutputSchema,
  },
  async (input) => {
    if (!input.questionText && !input.imageDataUri) {
      throw new Error('Either a question text or an image URI must be provided.');
    }

    const prompt = `
      You are an expert tutor and problem solver. A student needs help with a question.
      Your task is to provide a clear, concise answer and a detailed, step-by-step explanation for the given question.
      The final response MUST be in the following language: {{language}}.

      The user's question is provided below, either as text, an image, or both.
      
      {{#if questionText}}
      Question from text:
      "{{questionText}}"
      {{/if}}

      {{#if imageDataUri}}
      Question from image:
      {{media url=imageDataUri}}
      {{/if}}

      First, provide the direct answer. Then, provide a detailed explanation of how to get that answer.
      Ensure your entire response (both answer and explanation) is in {{language}}.
      Structure the response according to the provided JSON schema.
    `;

    const { output } = await ai.generate({
      prompt: prompt,
      input: {
        questionText: input.questionText,
        imageDataUri: input.imageDataUri,
        language: input.language,
      },
      output: {
        schema: HomeworkHelperOutputSchema,
      },
      config: {
        temperature: 0.2, // Be more factual
      },
    });

    return output!;
  }
);

// Export a wrapper function to be called from the client-side.
export async function getHomeworkAnswer(input: HomeworkHelperInput): Promise<HomeworkHelperOutput> {
  return homeworkHelperFlow(input);
}
