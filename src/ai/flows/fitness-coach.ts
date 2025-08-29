
'use server';

/**
 * @fileOverview An AI-powered fitness coach that generates weekly workout plans.
 */

import { ai } from '@/ai/genkit';
import {
  FitnessCoachInput,
  FitnessCoachInputSchema,
  FitnessCoachOutput,
  FitnessCoachOutputSchema,
} from './fitness-coach.schema';

// Define the Genkit flow.
const fitnessCoachFlow = ai.defineFlow(
  {
    name: 'fitnessCoachFlow',
    inputSchema: FitnessCoachInputSchema,
    outputSchema: FitnessCoachOutputSchema,
  },
  async (input) => {
    const prompt = `
      You are an expert fitness coach. A user needs a personalized weekly workout plan.
      Their goal is: {{goal}}.
      Their fitness level is: {{fitnessLevel}}.
      They can work out {{daysPerWeek}} days per week.

      Create a balanced and effective weekly workout plan for them.
      The plan should include a mix of strength training, cardio, and rest days, appropriate for their fitness level.
      For each workout day, provide a clear focus (e.g., "Upper Body", "Leg Day") and a list of 4-6 exercises with sets and reps.
      If days are less than 7, include "Rest Day" for the other days.
      Ensure the response is structured according to the provided JSON schema.
      Give the plan a motivational title and a brief description.
      For beginners, focus on compound movements and proper form.
      For intermediate/advanced, you can include more complex exercises and techniques.
    `;

    const { output } = await ai.generate({
      prompt: prompt,
      input: {
        goal: input.goal,
        fitnessLevel: input.fitnessLevel,
        daysPerWeek: input.daysPerWeek.toString(),
      },
      output: {
        schema: FitnessCoachOutputSchema,
      },
      config: {
        temperature: 0.7,
      },
    });

    return output!;
  }
);

// Export a wrapper function to be called from the client-side.
export async function generateWorkoutPlan(input: FitnessCoachInput): Promise<FitnessCoachOutput> {
  return fitnessCoachFlow(input);
}
