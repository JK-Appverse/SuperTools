'use server';

/**
 * @fileOverview An AI flow to suggest the best tool for a user's query.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ToolSuggesterInputSchema = z.object({
  query: z.string().describe('The user\'s search query or task description.'),
  availableTools: z.array(z.string()).describe('A list of the available tool names.'),
});
export type ToolSuggesterInput = z.infer<typeof ToolSuggesterInputSchema>;

const ToolSuggesterOutputSchema = z.object({
  suggestion: z.string().optional().describe('The name of the single best-matching tool from the available list, or nothing if no tool is a good match.'),
});
export type ToolSuggesterOutput = z.infer<typeof ToolSuggesterOutputSchema>;


export async function suggestTool(input: ToolSuggesterInput): Promise<ToolSuggesterOutput> {
  return toolSuggesterFlow(input);
}


const toolSuggesterFlow = ai.defineFlow(
  {
    name: 'toolSuggesterFlow',
    inputSchema: ToolSuggesterInputSchema,
    outputSchema: ToolSuggesterOutputSchema,
  },
  async (input) => {
    const prompt = `
      You are an intelligent assistant for a web application called "ToolSuite".
      Your job is to help users find the right tool for their task.

      A user has searched for the following: "{{query}}"

      Based on their query, which of the following available tools is the single best fit?
      Available Tools: {{join availableTools ", "}}

      Analyze the user's query and the list of available tools.
      If one of the tools is a clear and direct match for the user's query, return its exact name in the 'suggestion' field.
      For example, if the query is "make a picture smaller", you should suggest "Image Optimizer".
      If the query is "translate to spanish", you should suggest "Language Translator".
      If no tool is a good match, or if the query is ambiguous, do not suggest anything; leave the 'suggestion' field empty.
      Only return the name of one tool.
    `;

    const { output } = await ai.generate({
      prompt,
      input: {
        query: input.query,
        availableTools: input.availableTools,
      },
      output: {
        schema: ToolSuggesterOutputSchema,
      },
      config: {
        temperature: 0.2, // Be more deterministic
      },
    });

    return output!;
  }
);
