
'use server';

/**
 * @fileOverview A Genkit flow for suggesting recipes based on available ingredients or a search query.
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
      You are an expert home chef. Your response must be in ${input.language || 'English'}.
      
      {{#if query}}
      A user is searching for a recipe with the query: "{{query}}".
      Your task is to provide one detailed, easy-to-follow recipe that matches this query.
      For the recipe, provide:
      1. A creative and appealing name for the dish.
      2. The list of all ingredients required.
      3. Clear, step-by-step instructions.

      {{else if ingredients}}
      A user has the following ingredients available: {{join ingredients ", "}}.
      Your task is to suggest one or two simple, delicious recipes that can be primarily made
      using these ingredients. You can assume the user has basic pantry staples like salt, pepper, oil, and water.
      For each recipe, provide:
      1. A creative and appealing name for the dish.
      2. The list of ingredients from the user's list that are used in the recipe.
      3. Clear, step-by-step instructions.
      If the ingredients are too random to make a coherent dish (e.g., "ketchup, pickles, and milk"),
      return an empty recipes array.
      
      {{else}}
      Return an empty recipes array as no query or ingredients were provided.
      {{/if}}

      Ensure the recipes are easy to follow for a novice cook. Format your response according to the provided schema.
    `;

    const { output } = await ai.generate({
      prompt: prompt,
      input: {
        ingredients: input.ingredients,
        query: input.query,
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
