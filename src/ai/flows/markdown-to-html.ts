'use server';

/**
 * @fileOverview A Genkit flow for converting Markdown to HTML.
 *
 * @exports markdownToHtml - The main function to convert Markdown.
 * @exports MarkdownToHtmlInput - The input type for the function.
 * @exports MarkdownToHtmlOutput - The output type for the function.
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

export async function markdownToHtml(
  input: MarkdownToHtmlInput
): Promise<MarkdownToHtmlOutput> {
  return markdownToHtmlFlow(input);
}

const prompt = ai.definePrompt({
    name: 'markdownToHtmlPrompt',
    input: { schema: MarkdownToHtmlInputSchema },
    output: { schema: MarkdownToHtmlOutputSchema },
    prompt: `Convert the following Markdown to HTML. Do not include any explanations, just the raw HTML output.
    
    Markdown:
    {{{markdown}}}
    `
});


const markdownToHtmlFlow = ai.defineFlow(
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
