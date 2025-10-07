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

First, determine if the image contains a recognizable civic issue (e.g., Pothole, Streetlight, Garbage, Water, Electrical, Traffic).

If the image DOES NOT contain a civic issue:
- Set isCivicIssue to false.
- Set issueType to "Not Applicable".
- Set title to "Not a Civic Issue".
- Set description to a brief explanation of why the image is not a civic issue.
- Set severity to "N/A".
- Set tags to an empty array.

If the image DOES contain a civic issue:
- Set isCivicIssue to true.
- Analyze the image and provide the following:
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
