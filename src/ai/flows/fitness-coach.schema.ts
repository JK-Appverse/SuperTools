
/**
 * @fileOverview Schemas and types for the AI Fitness Coach flow.
 */

import { z } from 'zod';

// Define the input schema for the fitness coach flow.
export const FitnessCoachInputSchema = z.object({
  goal: z.string().describe('The user\'s primary fitness goal (e.g., "weight_loss", "muscle_gain", "general_fitness").'),
  fitnessLevel: z.string().describe('The user\'s current fitness level (e.g., "beginner", "intermediate", "advanced").'),
  daysPerWeek: z.number().int().min(1).max(7).describe('The number of days the user can work out per week.'),
  language: z.string().describe('The language for the workout plan (e.g., "English", "Hindi").'),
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
