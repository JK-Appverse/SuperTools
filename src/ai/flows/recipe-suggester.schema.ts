
/**
 * @fileOverview Schema and types for the AI Chef recipe suggester flow.
 */
import { z } from 'genkit';

export const RecipeSuggesterInputSchema = z.object({
  ingredients: z.array(z.string()).optional().describe('A list of available ingredients.'),
  query: z.string().optional().describe('A specific recipe name or query to search for.'),
  language: z.string().optional().describe('The language for the recipe (e.g., "English", "Hindi"). Defaults to English if not provided.'),
});
export type RecipeSuggesterInput = z.infer<typeof RecipeSuggesterInputSchema>;

export const RecipeSchema = z.object({
    name: z.string().describe("The name of the recipe."),
    ingredients: z.array(z.string()).describe("A list of ingredients required for this recipe. If the user provided ingredients, use them. Otherwise, list the necessary ingredients."),
    instructions: z.string().describe("The step-by-step instructions to prepare the dish."),
});
export type Recipe = z.infer<typeof RecipeSchema>;

export const RecipeSuggesterOutputSchema = z.object({
  recipes: z.array(RecipeSchema).describe('A list of 1 to 2 suggested recipes.'),
});
export type RecipeSuggesterOutput = z.infer<typeof RecipeSuggesterOutputSchema>;
