'use server';

/**
 * @fileOverview A flow for generating a description of a civic issue from an image.
 *
 * - generateIssueDescription - A function that handles the issue description generation process.
 */

import {ai} from '@/ai/genkit';
import { GenerateIssueDescriptionInput, GenerateIssueDescriptionInputSchema, GenerateIssueDescriptionOutput, GenerateIssueDescriptionOutputSchema } from './generate-issue-description.types';


export async function generateIssueDescription(
  input: GenerateIssueDescriptionInput
): Promise<GenerateIssueDescriptionOutput> {
  return generateIssueDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateIssueDescriptionPrompt',
  input: {schema: GenerateIssueDescriptionInputSchema},
  output: {schema: GenerateIssueDescriptionOutputSchema},
  prompt: `You are an AI assistant specializing in describing civic issues based on images.

  Generate a detailed description of the civic issue present in the following image.

  Image: {{media url=photoDataUri}}`,
});

const generateIssueDescriptionFlow = ai.defineFlow(
  {
    name: 'generateIssueDescriptionFlow',
    inputSchema: GenerateIssueDescriptionInputSchema,
    outputSchema: GenerateIssueDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
