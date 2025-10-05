'use server';

/**
 * @fileOverview AI flow to suggest a severity level for a civic issue based on an uploaded photo and description.
 *
 * - suggestIssueSeverity - A function that handles the issue severity suggestion process.
 */

import {ai} from '@/ai/genkit';
import { SuggestIssueSeverityInput, SuggestIssueSeverityInputSchema, SuggestIssueSeverityOutput, SuggestIssueSeverityOutputSchema } from './suggest-issue-severity.types';


export async function suggestIssueSeverity(
  input: SuggestIssueSeverityInput
): Promise<SuggestIssueSeverityOutput> {
  return suggestIssueSeverityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestIssueSeverityPrompt',
  input: {schema: SuggestIssueSeverityInputSchema},
  output: {schema: SuggestIssueSeverityOutputSchema},
  prompt: `You are an AI assistant designed to determine the severity of a civic issue based on a photo and description.

  Based on the image and description provided, classify the severity as Low, Medium, High, or Critical.

  Description: {{{description}}}
  Photo: {{media url=photoDataUri}}

  Return ONLY the severity level.
  `,
});

const suggestIssueSeverityFlow = ai.defineFlow(
  {
    name: 'suggestIssueSeverityFlow',
    inputSchema: SuggestIssueSeverityInputSchema,
    outputSchema: SuggestIssueSeverityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
