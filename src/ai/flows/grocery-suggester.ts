
'use server';

/**
 * @fileOverview A Genkit flow for suggesting grocery items.
 */

import { ai } from '@/ai/genkit';
import {
  GrocerySuggesterInput,
  GrocerySuggesterInputSchema,
  GrocerySuggesterOutput,
  GrocerySuggesterOutputSchema,
} from './grocery-suggester.schema';

const grocerySuggesterFlow = ai.defineFlow(
  {
    name: 'grocerySuggesterFlow',
    inputSchema: GrocerySuggesterInputSchema,
    outputSchema: GrocerySuggesterOutputSchema,
  },
  async (input) => {
    const prompt = `
      You are an expert shopping assistant. A user is creating a grocery list for "{{topic}}".
      Their current list contains: {{#if existingItems}}{{join existingItems ", "}}{{else}}nothing{{/if}}.

      Based on the topic, suggest 5-7 additional, common grocery items they might need.
      Do not suggest items they already have on their list.
      Only return the suggested items.
    `;

    const { output } = await ai.generate({
      prompt: prompt,
      input: {
        topic: input.topic,
        existingItems: input.existingItems
      },
      output: {
        schema: GrocerySuggesterOutputSchema,
      },
      config: {
        temperature: 0.8,
      },
    });

    return output!;
  }
);

export async function suggestGroceryItems(
  input: GrocerySuggesterInput
): Promise<GrocerySuggesterOutput> {
  return grocerySuggesterFlow(input);
}
