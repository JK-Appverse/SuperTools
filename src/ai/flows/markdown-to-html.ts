'use server';

/**
 * @fileOverview A Genkit flow for converting Markdown to HTML.
 *
 * @exports markdownToHtml - The main function to convert Markdown.
 */

import { ai } from '@/ai/genkit';
import {
  markdownToHtmlFlow,
  type MarkdownToHtmlInput,
  type MarkdownToHtmlOutput,
} from '@/ai/schemas/markdown-to-html';

export async function markdownToHtml(
  input: MarkdownToHtmlInput
): Promise<MarkdownToHtmlOutput> {
  return markdownToHtmlFlow(input);
}
