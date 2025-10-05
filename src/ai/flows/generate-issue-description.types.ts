import {z} from 'genkit';

export const GenerateIssueDescriptionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a civic issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateIssueDescriptionInput = z.infer<typeof GenerateIssueDescriptionInputSchema>;

export const GenerateIssueDescriptionOutputSchema = z.object({
  description: z.string().describe('A detailed description of the civic issue.'),
});
export type GenerateIssueDescriptionOutput = z.infer<typeof GenerateIssueDescriptionOutputSchema>;
