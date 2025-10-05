'use server';
/**
 * @fileOverview Automatically tags civic issues with relevant keywords based on image analysis.
 *
 * - tagCivicIssue - A function that handles the civic issue tagging process.
 */

import {ai} from '@/ai/genkit';
import { TagCivicIssueInput, TagCivicIssueInputSchema, TagCivicIssueOutput, TagCivicIssueOutputSchema } from './tag-civic-issue.types';


export async function tagCivicIssue(input: TagCivicIssueInput): Promise<TagCivicIssueOutput> {
  return tagCivicIssueFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tagCivicIssuePrompt',
  input: {schema: TagCivicIssueInputSchema},
  output: {schema: TagCivicIssueOutputSchema},
  prompt: `You are an expert in identifying civic issues from images and tagging them with relevant keywords.

  Based on the image, identify the most relevant tags for the civic issue.  The tags should be selected from the following list: Potholes, Streetlights, Garbage, Water, Electrical, Traffic.  Return ONLY the array of tags as a JSON array. Do not include any other descriptive text.

  Image: {{media url=photoDataUri}}`,
});

const tagCivicIssueFlow = ai.defineFlow(
  {
    name: 'tagCivicIssueFlow',
    inputSchema: TagCivicIssueInputSchema,
    outputSchema: TagCivicIssueOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
