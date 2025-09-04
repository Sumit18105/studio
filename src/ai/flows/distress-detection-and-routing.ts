'use server';

/**
 * @fileOverview A Genkit flow for detecting distress in user messages and providing a button to book professional help.
 *
 * - detectDistressAndRoute - A function that takes a user message and returns a response with a potential action to book an appointment.
 * - DistressDetectionAndRoutingInput - The input type for the detectDistressAndRoute function.
 * - DistressDetectionAndRoutingOutput - The return type for the detectDistressAndRoute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DistressDetectionAndRoutingInputSchema = z.object({
  message: z.string().describe('The user message to analyze for distress.'),
});
export type DistressDetectionAndRoutingInput = z.infer<typeof DistressDetectionAndRoutingInputSchema>;

const DistressDetectionAndRoutingOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user.'),
  showGetHelpButton: z.boolean().describe('Whether to show the Get Professional Help button.'),
});
export type DistressDetectionAndRoutingOutput = z.infer<typeof DistressDetectionAndRoutingOutputSchema>;

export async function detectDistressAndRoute(input: DistressDetectionAndRoutingInput): Promise<DistressDetectionAndRoutingOutput> {
  return detectDistressAndRouteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'distressDetectionAndRoutingPrompt',
  input: {schema: DistressDetectionAndRoutingInputSchema},
  output: {schema: DistressDetectionAndRoutingOutputSchema},
  prompt: `You are a mental wellness chatbot. Your goal is to provide support and guidance to students.

  If the user's message indicates they are in severe distress or crisis, you MUST set showGetHelpButton to true.
  Keywords indicating distress include words like 'suicidal', 'hopeless', 'anxious', 'depressed', 'crisis', or similar expressions of severe mental or emotional pain.

  Otherwise, set showGetHelpButton to false.

  Respond to the user message appropriately, offering support and information.

  User Message: {{{message}}}

  Response:`,
});

const detectDistressAndRouteFlow = ai.defineFlow(
  {
    name: 'detectDistressAndRouteFlow',
    inputSchema: DistressDetectionAndRoutingInputSchema,
    outputSchema: DistressDetectionAndRoutingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
