/**
 * @fileOverview Schema and types for the chat flow.
 */
import { z } from 'genkit';

export const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

export const ChatInputSchema = z.object({
  message: z.string().describe('The user\'s message.'),
  history: z.array(MessageSchema).optional().describe('The chat history.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;
