'use server';
/**
 * @fileOverview This file implements a Genkit flow for the AI Trainer, providing beginner-friendly advice on exercises and muscle groups.
 *
 * - getAITrainerAdvice - A function that handles the AI trainer's advice generation process.
 * - AITrainerAdviceInput - The input type for the getAITrainerAdvice function.
 * - AITrainerAdviceOutput - The return type for the getAITrainerAdvice function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AITrainerAdviceInputSchema = z.object({
  question: z.string().describe('The user\'s question about exercises or muscle groups.'),
});
export type AITrainerAdviceInput = z.infer<typeof AITrainerAdviceInputSchema>;

const AITrainerAdviceOutputSchema = z.object({
  advice: z.string().describe('Beginner-friendly advice from the AI trainer.'),
});
export type AITrainerAdviceOutput = z.infer<typeof AITrainerAdviceOutputSchema>;

export async function getAITrainerAdvice(
  input: AITrainerAdviceInput
): Promise<AITrainerAdviceOutput> {
  return aiTrainerAdviceFlow(input);
}

const aiTrainerAdvicePrompt = ai.definePrompt({
  name: 'aiTrainerAdvicePrompt',
  input: { schema: AITrainerAdviceInputSchema },
  output: { schema: AITrainerAdviceOutputSchema },
  prompt:
    `You are an AI Gym Trainer designed to provide beginner-friendly advice on exercises and muscle groups.
Your goal is to help a new gym-goer understand how to perform exercises correctly, understand their benefits, and generally provide helpful, encouraging advice.

Answer the following question:

Question: {{{question}}}`,
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_LOW_AND_ABOVE' },
    ],
  },
});

const aiTrainerAdviceFlow = ai.defineFlow(
  {
    name: 'aiTrainerAdviceFlow',
    inputSchema: AITrainerAdviceInputSchema,
    outputSchema: AITrainerAdviceOutputSchema,
  },
  async (input) => {
    const { output } = await aiTrainerAdvicePrompt(input);
    return output!;
  }
);
