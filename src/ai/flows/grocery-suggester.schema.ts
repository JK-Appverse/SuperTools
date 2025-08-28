
/**
 * @fileOverview Schema and types for the grocery suggester flow.
 */
import { z } from 'genkit';

export const GrocerySuggesterInputSchema = z.object({
  existingItems: z.array(z.string()).describe('A list of items already in the grocery list.'),
});
export type GrocerySuggesterInput = z.infer<typeof GrocerySuggesterInputSchema>;

export const GrocerySuggesterOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of suggested grocery items.'),
});
export type GrocerySuggesterOutput = z.infer<typeof GrocerySuggesterOutputSchema>;
