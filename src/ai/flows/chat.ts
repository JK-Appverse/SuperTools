'use server';

/**
 * @fileOverview A Genkit flow for handling chat conversations.
 *
 * This file defines a streaming Genkit flow that takes a user's message
 * and the chat history, then returns a streamed response from the AI model.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { ChatInputSchema } from './chat.schema';

export const chat = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    const { stream } = await ai.generate({
      prompt: input.message,
      history: input.history,
      stream: true,
    });

    let response = '';
    for await (const chunk of stream) {
      response += chunk.text;
    }
    return response;
  }
);

export async function* streamChat(input: z.infer<typeof ChatInputSchema>) {
  const { stream } = await ai.generate({
    prompt: input.message,
    history: input.history,
    stream: true,
  });

  for await (const chunk of stream) {
    yield chunk.text;
  }
}
