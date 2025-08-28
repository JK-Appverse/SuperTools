
'use server';

/**
 * @fileOverview A Genkit flow for suggesting grocery items based on an existing list.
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
      You are an expert shopping assistant. A user is creating a grocery list.
      Their current list contains: {{#if existingItems}}{{join existingItems ", "}}{{else}}nothing{{/if}}.

      Based on the items on their list, deduce the theme or meal they might be preparing (e.g., "Pasta Night", "Baking a Cake", "Salad Ingredients").
      Then, suggest 5-7 additional, common grocery items they might need to complete their shopping.
      Do not suggest items they already have on their list.
      Only return the suggested items. If the list is empty, suggest some common weekly essentials.
    `;

    const { output } = await ai.generate({
      prompt: prompt,
      input: {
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
