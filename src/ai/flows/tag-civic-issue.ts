'use server';
/**
 * @fileOverview Automatically tags civic issues with relevant keywords based on image analysis.
 *
 * - tagCivicIssue - A function that handles the civic issue tagging process.
 * - TagCivicIssueInput - The input type for the tagCivicIssue function.
 * - TagCivicIssueOutput - The return type for the tagCivicIssue function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TagCivicIssueInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the civic issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type TagCivicIssueInput = z.infer<typeof TagCivicIssueInputSchema>;

const TagCivicIssueOutputSchema = z.object({
  tags: z.array(z.string()).describe('An array of tags relevant to the civic issue.'),
});
export type TagCivicIssueOutput = z.infer<typeof TagCivicIssueOutputSchema>;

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
