
'use server';

/**
 * @fileOverview An AI-powered fitness coach that generates weekly workout plans.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

// Define the input schema for the fitness coach flow.
export const FitnessCoachInputSchema = z.object({
  goal: z.string().describe('The user\'s primary fitness goal (e.g., "weight_loss", "muscle_gain", "general_fitness").'),
  fitnessLevel: z.string().describe('The user\'s current fitness level (e.g., "beginner", "intermediate", "advanced").'),
  daysPerWeek: z.number().int().min(1).max(7).describe('The number of days the user can work out per week.'),
});
export type FitnessCoachInput = z.infer<typeof FitnessCoachInputSchema>;

// Define the output schema for a single day's workout.
const DailyWorkoutSchema = z.object({
  day: z.string().describe('The day of the week (e.g., "Day 1", "Monday").'),
  focus: z.string().describe('The main focus of the workout (e.g., "Full Body Strength", "Cardio & Core", "Rest").'),
  exercises: z.array(z.object({
    name: z.string().describe('The name of the exercise.'),
    sets: z.string().describe('The number of sets and reps (e.g., "3 sets of 10-12 reps").'),
  })).describe('A list of exercises for the day.'),
});

// Define the output schema for the entire workout plan.
export const FitnessCoachOutputSchema = z.object({
  title: z.string().describe('A catchy title for the workout plan.'),
  description: z.string().describe('A brief description of the workout plan.'),
  weeklySchedule: z.array(DailyWorkoutSchema).describe('The workout schedule for the week.'),
});
export type FitnessCoachOutput = z.infer<typeof FitnessCoachOutputSchema>;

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
