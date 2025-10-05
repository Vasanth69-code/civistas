import {z} from 'genkit';

export const TagCivicIssueInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the civic issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type TagCivicIssueInput = z.infer<typeof TagCivicIssueInputSchema>;

export const TagCivicIssueOutputSchema = z.object({
  tags: z.array(z.string()).describe('An array of tags relevant to the civic issue.'),
});
export type TagCivicIssueOutput = z.infer<typeof TagCivicIssueOutputSchema>;
