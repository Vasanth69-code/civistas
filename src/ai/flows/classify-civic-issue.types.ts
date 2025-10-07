import {z} from 'genkit';

export const ClassifyCivicIssueInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a civic issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ClassifyCivicIssueInput = z.infer<typeof ClassifyCivicIssueInputSchema>;

export const ClassifyCivicIssueOutputSchema = z.object({
  isCivicIssue: z.boolean().describe('Whether the image contains a recognizable civic issue.'),
  issueType: z.string().describe('The classified type of civic issue. If not a civic issue, return "Not Applicable".'),
  title: z.string().describe('A suggested title for the issue. If not a civic issue, return "Not a Civic Issue".'),
  description: z.string().describe('A detailed description of the civic issue. If not a civic issue, explain why.'),
  severity: z.enum(['Low', 'Medium', 'High', 'Critical', 'N/A']).describe('The severity of the issue. If not applicable, return "N/A".'),
  tags: z.array(z.string()).describe('Tags categorizing the issue. Return an empty array if not a civic issue.'),
});
export type ClassifyCivicIssueOutput = z.infer<typeof ClassifyCivicIssueOutputSchema>;
