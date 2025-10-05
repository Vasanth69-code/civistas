'use server';

/**
 * @fileOverview A flow for generating a description of a civic issue from an image.
 *
 * - generateIssueDescription - A function that handles the issue description generation process.
 * - GenerateIssueDescriptionInput - The input type for the generateIssueDescription function.
 * - GenerateIssueDescriptionOutput - The return type for the generateIssueDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateIssueDescriptionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a civic issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateIssueDescriptionInput = z.infer<typeof GenerateIssueDescriptionInputSchema>;

const GenerateIssueDescriptionOutputSchema = z.object({
  description: z.string().describe('A detailed description of the civic issue.'),
});
export type GenerateIssueDescriptionOutput = z.infer<typeof GenerateIssueDescriptionOutputSchema>;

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
