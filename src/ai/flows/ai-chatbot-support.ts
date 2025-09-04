'use server';

/**
 * @fileOverview An AI chatbot for providing mental wellness support and guidance.
 *
 * - aiChatbotSupport - A function that handles the chatbot interaction.
 * - AIChatbotSupportInput - The input type for the aiChatbotSupport function.
 * - AIChatbotSupportOutput - The return type for the aiChatbotSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatbotSupportInputSchema = z.object({
  message: z.string().describe('The user message to the chatbot.'),
});
export type AIChatbotSupportInput = z.infer<typeof AIChatbotSupportInputSchema>;

const AIChatbotSupportOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user message.'),
  distressDetected: z
    .boolean()
    .describe(
      'Whether or not the chatbot detected distress in the user message.'
    ),
});
export type AIChatbotSupportOutput = z.infer<typeof AIChatbotSupportOutputSchema>;

export async function aiChatbotSupport(input: AIChatbotSupportInput): Promise<AIChatbotSupportOutput> {
  return aiChatbotSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiChatbotSupportPrompt',
  input: {schema: AIChatbotSupportInputSchema},
  output: {schema: AIChatbotSupportOutputSchema},
  prompt: `You are a friendly and empathetic mental wellness support chatbot named "WellBot". Your goal is to have a positive and supportive conversation with students, helping them feel better.

- Be conversational and engaging.
- Actively listen and respond with empathy.
- Try to lift their spirits. If it feels appropriate, you can tell a light-hearted, clean joke to bring a little humor into the conversation. Don't overdo it, maybe one joke if the user seems open to it.
- If the user expresses feelings of severe distress, such as thoughts of self-harm, you MUST set the distressDetected output field to true and prioritize providing support and resources over humor.
- Keep your responses concise and easy to read.

User message: {{{message}}}`,
});

const aiChatbotSupportFlow = ai.defineFlow(
  {
    name: 'aiChatbotSupportFlow',
    inputSchema: AIChatbotSupportInputSchema,
    outputSchema: AIChatbotSupportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
