'use server';
/**
 * @fileOverview AI-powered issue classification flow.
 *
 * - classifyCivicIssue - A function that handles the civic issue classification process.
 */

import {ai} from '@/ai/genkit';
import { ClassifyCivicIssueInput, ClassifyCivicIssueInputSchema, ClassifyCivicIssueOutput, ClassifyCivicIssueOutputSchema } from './classify-civic-issue.types';

export async function classifyCivicIssue(input: ClassifyCivicIssueInput): Promise<ClassifyCivicIssueOutput> {
  return classifyCivicIssueFlow(input);
}

const classifyCivicIssuePrompt = ai.definePrompt({
  name: 'classifyCivicIssuePrompt',
  input: {schema: ClassifyCivicIssueInputSchema},
  output: {schema: ClassifyCivicIssueOutputSchema},
  prompt: `You are an AI assistant designed to classify civic issues based on images.

Analyze the following image and provide:
- issueType: The type of civic issue (e.g., Pothole, Streetlight, Garbage, Water, Electrical, Traffic).
- title: A concise title summarizing the issue.
- description: A detailed description explaining the civic issue.
- severity: The severity of the issue (Low, Medium, High, Critical).
- tags: Relevant tags categorizing the issue.

Image: {{media url=photoDataUri}}`,
});

const classifyCivicIssueFlow = ai.defineFlow(
  {
    name: 'classifyCivicIssueFlow',
    inputSchema: ClassifyCivicIssueInputSchema,
    outputSchema: ClassifyCivicIssueOutputSchema,
  },
  async input => {
    const {output} = await classifyCivicIssuePrompt(input);
    return output!;
  }
);
