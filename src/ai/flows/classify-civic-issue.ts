'use server';
/**
 * @fileOverview AI-powered issue classification flow.
 *
 * - classifyCivicIssue - A function that handles the civic issue classification process.
 * - ClassifyCivicIssueInput - The input type for the classifyCivicIssue function.
 * - ClassifyCivicIssueOutput - The return type for the classifyCivicIssue function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyCivicIssueInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a civic issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ClassifyCivicIssueInput = z.infer<typeof ClassifyCivicIssueInputSchema>;

const ClassifyCivicIssueOutputSchema = z.object({
  issueType: z.string().describe('The classified type of civic issue.'),
  title: z.string().describe('A suggested title for the issue.'),
  description: z.string().describe('A detailed description of the civic issue.'),
  severity: z.enum(['Low', 'Medium', 'High', 'Critical']).describe('The severity of the issue.'),
  tags: z.array(z.string()).describe('Tags categorizing the issue.'),
});
export type ClassifyCivicIssueOutput = z.infer<typeof ClassifyCivicIssueOutputSchema>;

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
