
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
    
    // Constructing the full prompt string manually.
    let fullPrompt = `
You are an expert tutor and problem solver. A student needs help with a question.
Your task is to provide a clear, concise answer and a detailed, step-by-step explanation for the given question.
The final response MUST be in the following language: ${input.language}.

The user's question is provided below, either as text, an image, or both.
`;
    
    if (input.questionText) {
        fullPrompt += `\nQuestion from text:\n"${input.questionText}"`;
    }

    // Note: The media part will be added separately in the generate call.
    if (input.imageDataUri) {
        fullPrompt += `\nQuestion from image is attached.`;
    }
    
    fullPrompt += `
First, provide the direct answer. Then, provide a detailed explanation of how to get that answer.
Ensure your entire response (both answer and explanation) is in ${input.language}.
Structure the response according to the provided JSON schema.
`;

    // Build the prompt parts for the generate call
    const promptParts = [];
    promptParts.push({ text: fullPrompt });
    if(input.imageDataUri) {
      promptParts.push({ media: { url: input.imageDataUri } });
    }

    const { output } = await ai.generate({
      prompt: promptParts,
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
