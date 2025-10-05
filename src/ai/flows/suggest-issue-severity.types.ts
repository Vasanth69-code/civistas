import {z} from 'genkit';

export const SuggestIssueSeverityInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the civic issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().describe('The description of the civic issue.'),
});
export type SuggestIssueSeverityInput = z.infer<typeof SuggestIssueSeverityInputSchema>;

export const SuggestIssueSeverityOutputSchema = z.object({
  severity: z
    .enum(['Low', 'Medium', 'High', 'Critical'])
    .describe('The suggested severity level for the civic issue.'),
});
export type SuggestIssueSeverityOutput = z.infer<typeof SuggestIssueSeverityOutputSchema>;
