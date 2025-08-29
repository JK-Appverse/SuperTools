
/**
 * @fileOverview Schemas and types for the AI Homework Helper flow.
 */
import { z } from 'genkit';

// Input schema for the Homework Helper flow.
export const HomeworkHelperInputSchema = z.object({
  questionText: z.string().optional().describe("The user's question in text form."),
  imageDataUri: z
    .string()
    .optional()
    .describe(
      "A photo of the question, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  language: z.string().describe('The language for the generated answer and explanation (e.g., "English", "Hindi").'),
});
export type HomeworkHelperInput = z.infer<typeof HomeworkHelperInputSchema>;


// Output schema for the explanation.
export const HomeworkHelperOutputSchema = z.object({
  answer: z.string().describe('A direct and concise answer to the question in the requested language.'),
  explanation: z.string().describe('A detailed, step-by-step explanation of how to arrive at the answer, in the requested language.'),
});
export type HomeworkHelperOutput = z.infer<typeof HomeworkHelperOutputSchema>;
