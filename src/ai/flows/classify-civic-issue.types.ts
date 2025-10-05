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
  issueType: z.string().describe('The classified type of civic issue.'),
  title: z.string().describe('A suggested title for the issue.'),
  description: z.string().describe('A detailed description of the civic issue.'),
  severity: z.enum(['Low', 'Medium', 'High', 'Critical']).describe('The severity of the issue.'),
  tags: z.array(z.string()).describe('Tags categorizing the issue.'),
});
export type ClassifyCivicIssueOutput = z.infer<typeof ClassifyCivicIssueOutputSchema>;
