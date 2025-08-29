
'use server';

/**
 * @fileOverview An AI-powered coach that generates step-by-step plans to achieve goals.
 */

import { ai } from '@/ai/genkit';
import {
  GoalAchieverInput,
  GoalAchieverInputSchema,
  GoalAchieverOutput,
  GoalAchieverOutputSchema,
} from './goal-achiever.schema';

const goalAchieverFlow = ai.defineFlow(
  {
    name: 'goalAchieverFlow',
    inputSchema: GoalAchieverInputSchema,
    outputSchema: GoalAchieverOutputSchema,
  },
  async (input) => {
    const prompt = `
      You are an expert life and productivity coach. A user needs a detailed, step-by-step plan to achieve their goal.

      The user's goal is: "{{goal}}"
      They want to achieve it in: "{{timeframe}}"
      The plan must be written in the following language: {{language}}.

      Your task is to create a practical, encouraging, and actionable plan.
      - Start with a motivational title and a brief description for the plan.
      - Break down the main goal into smaller, manageable steps or milestones.
      - For each step, provide a clear title, a detailed description of what to do, and a suggested duration or timeline for that step.
      - The plan should be realistic for the given timeframe.
      - Ensure the entire response, including titles and descriptions, is in the requested language ({{language}}).
      - Structure the response according to the provided JSON schema.
    `;

    const { output } = await ai.generate({
      prompt: prompt,
      input: {
        goal: input.goal,
        timeframe: input.timeframe,
        language: input.language,
      },
      output: {
        schema: GoalAchieverOutputSchema,
      },
      config: {
        temperature: 0.7,
      },
    });

    return output!;
  }
);

// Export a wrapper function to be called from the client-side.
export async function generateGoalPlan(input: GoalAchieverInput): Promise<GoalAchieverOutput> {
  return goalAchieverFlow(input);
}

    