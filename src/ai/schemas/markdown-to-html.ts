/**
 * @fileOverview Schemas and flow definition for converting Markdown to HTML.
 *
 * @exports MarkdownToHtmlInputSchema - Zod schema for the input.
 * @exports MarkdownToHtmlInput - The TypeScript type for the input.
 * @exports MarkdownToHtmlOutputSchema - Zod schema for the output.
 * @exports MarkdownToHtmlOutput - The TypeScript type for the output.
 * @exports markdownToHtmlFlow - The Genkit flow for the conversion.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const MarkdownToHtmlInputSchema = z.object({
  markdown: z.string().describe('The Markdown content to convert.'),
});
export type MarkdownToHtmlInput = z.infer<typeof MarkdownToHtmlInputSchema>;

export const MarkdownToHtmlOutputSchema = z.object({
  html: z.string().describe('The converted HTML content.'),
});
export type MarkdownToHtmlOutput = z.infer<typeof MarkdownToHtmlOutputSchema>;

const prompt = ai.definePrompt({
    name: 'markdownToHtmlPrompt',
    input: { schema: MarkdownToHtmlInputSchema },
    output: { schema: MarkdownToHtmlOutputSchema },
    prompt: `Convert the following Markdown to HTML. Do not include any explanations, just the raw HTML output.
    
    Markdown:
    {{{markdown}}}
    `
});

export const markdownToHtmlFlow = ai.defineFlow(
  {
    name: 'markdownToHtmlFlow',
    inputSchema: MarkdownToHtmlInputSchema,
    outputSchema: MarkdownToHtmlOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
