'use server';

/**
 * @fileOverview An intelligent rerouting AI agent that adjusts a multimodal route when a travelator service is interrupted.
 *
 * - intelligentRerouting - A function that handles the route replanning process.
 * - IntelligentReroutingInput - The input type for the intelligentRerouting function.
 * - IntelligentReroutingOutput - The return type for the intelligentRerouting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentReroutingInputSchema = z.object({
  origin: z.string().describe('The starting location of the route.'),
  destination: z.string().describe('The destination location of the route.'),
  currentRoute: z.string().describe('A description of the current route being taken.'),
  interruptedTravelator: z
    .string()
    .describe('The name or ID of the travelator that is out of service.'),
  userPreferences: z
    .string()
    .optional()
    .describe('Any specific user preferences to consider, such as walking speed or mode of transport.'),
  realTimeUpdates: z
    .string()
    .optional()
    .describe('Real-time updates on foot traffic, alternative travelator availability, and crowd levels.'),
});
export type IntelligentReroutingInput = z.infer<typeof IntelligentReroutingInputSchema>;

const IntelligentReroutingOutputSchema = z.object({
  adjustedRoute: z.string().describe('A description of the adjusted route, considering the travelator interruption and other factors.'),
  reasoning: z.string().describe('The reasoning behind the adjusted route, including factors considered.'),
});
export type IntelligentReroutingOutput = z.infer<typeof IntelligentReroutingOutputSchema>;

export async function intelligentRerouting(input: IntelligentReroutingInput): Promise<IntelligentReroutingOutput> {
  return intelligentReroutingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentReroutingPrompt',
  input: {schema: IntelligentReroutingInputSchema},
  output: {schema: IntelligentReroutingOutputSchema},
  prompt: `You are an expert urban mobility assistant. A user is currently taking the following route:

{{currentRoute}}

The travelator named {{interruptedTravelator}} is now out of service. Please adjust the route to best accommodate this disruption, taking into account the following information:

User Preferences: {{userPreferences}}
Real-time Updates: {{realTimeUpdates}}

Consider alternative modes of transport, walking routes, and other available travelators.

Provide a description of the adjusted route and the reasoning behind it.

Adjusted Route: 
Reasoning:`,
});

const intelligentReroutingFlow = ai.defineFlow(
  {
    name: 'intelligentReroutingFlow',
    inputSchema: IntelligentReroutingInputSchema,
    outputSchema: IntelligentReroutingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
