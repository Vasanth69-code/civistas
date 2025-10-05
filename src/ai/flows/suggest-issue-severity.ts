'use server';

/**
 * @fileOverview AI flow to suggest a severity level for a civic issue based on an uploaded photo and description.
 *
 * - suggestIssueSeverity - A function that handles the issue severity suggestion process.
 * - SuggestIssueSeverityInput - The input type for the suggestIssueSeverity function.
 * - SuggestIssueSeverityOutput - The return type for the suggestIssueSeverity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestIssueSeverityInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the civic issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().describe('The description of the civic issue.'),
});
export type SuggestIssueSeverityInput = z.infer<typeof SuggestIssueSeverityInputSchema>;

const SuggestIssueSeverityOutputSchema = z.object({
  severity: z
    .enum(['Low', 'Medium', 'High', 'Critical'])
    .describe('The suggested severity level for the civic issue.'),
});
export type SuggestIssueSeverityOutput = z.infer<typeof SuggestIssueSeverityOutputSchema>;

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
