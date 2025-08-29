
/**
 * @fileOverview Schemas and types for the AI Goal Achiever flow.
 */
import { z } from 'zod';

// Input schema for the Goal Achiever flow.
export const GoalAchieverInputSchema = z.object({
  goal: z.string().describe('The user\'s primary goal (e.g., "Learn Python", "Run a 5k").'),
  timeframe: z.string().describe('The timeframe the user has to achieve the goal (e.g., "3 months", "1 year").'),
  language: z.string().describe('The language for the generated plan (e.g., "English", "Hindi").'),
});
export type GoalAchieverInput = z.infer<typeof GoalAchieverInputSchema>;

// Schema for a single step in the plan.
const PlanStepSchema = z.object({
  title: z.string().describe('A concise title for this step or milestone.'),
  description: z.string().describe('A detailed description of the actions to take for this step.'),
  duration: z.string().describe('The estimated time this step will take (e.g., "Week 1-2", "First Month").'),
});

// Output schema for the entire goal plan.
export const GoalAchieverOutputSchema = z.object({
  planTitle: z.string().describe('A motivational title for the generated plan.'),
  planDescription: z.string().describe('A brief, encouraging description of the plan.'),
  steps: z.array(PlanStepSchema).describe('The detailed, step-by-step plan to achieve the goal.'),
});
export type GoalAchieverOutput = z.infer<typeof GoalAchieverOutputSchema>;

    