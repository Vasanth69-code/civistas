import {z} from 'genkit';

export const DEPARTMENTS = [
    'Public Works',
    'Sanitation',
    'Transportation',
    'Parks & Recreation',
    'Water Department',
    'Code Enforcement',
    'Animal Control',
    'General Services',
    'Police Department',
    'Fire Department',
];

export const RouteIssueToDepartmentInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().describe('The description of the issue.'),
  category: z.string().describe('The pre-classified category of the issue (e.g., Pothole, Garbage).'),
});
export type RouteIssueToDepartmentInput = z.infer<typeof RouteIssueToDepartmentInputSchema>;

export const RouteIssueToDepartmentOutputSchema = z.object({
  department: z
    .enum(DEPARTMENTS as [string, ...string[]])
    .describe(
      'The city department the issue should be routed to.'
    ),
  reasoning: z
    .string()
    .describe('A brief explanation for why this department was chosen.'),
});
export type RouteIssueToDepartmentOutput = z.infer<typeof RouteIssueToDepartmentOutputSchema>;
