
'use server';

/**
 * @fileOverview A Genkit flow for suggesting recipes based on available ingredients.
 */

import { ai } from '@/ai/genkit';
import {
  RecipeSuggesterInput,
  RecipeSuggesterInputSchema,
  RecipeSuggesterOutput,
  RecipeSuggesterOutputSchema,
} from './recipe-suggester.schema';

const recipeSuggesterFlow = ai.defineFlow(
  {
    name: 'recipeSuggesterFlow',
    inputSchema: RecipeSuggesterInputSchema,
    outputSchema: RecipeSuggesterOutputSchema,
  },
  async (input) => {
    const prompt = `
      You are an expert home chef. A user has the following ingredients available:
      {{join ingredients ", "}}.

      Your task is to suggest one or two simple, delicious recipes that can be primarily made
      using these ingredients. You can assume the user has basic pantry staples like salt, pepper, oil, and water.

      For each recipe, provide:
      1. A creative and appealing name for the dish.
      2. The list of ingredients from the user's list that are used in the recipe.
      3. Clear, step-by-step instructions.

      Ensure the recipes are easy to follow for a novice cook. Format your response according to the provided schema.
      If the ingredients are too random to make a coherent dish (e.g., "ketchup, pickles, and milk"),
      return an empty recipes array.
    `;

    const { output } = await ai.generate({
      prompt: prompt,
      input: {
        ingredients: input.ingredients
      },
      output: {
        schema: RecipeSuggesterOutputSchema,
      },
      config: {
        temperature: 0.7,
      },
    });

    return output!;
  }
);

export async function suggestRecipes(
  input: RecipeSuggesterInput
): Promise<RecipeSuggesterOutput> {
  return recipeSuggesterFlow(input);
}
