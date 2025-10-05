'use server';

/**
 * @fileOverview This file defines a Genkit flow for routing a civic issue to the correct department.
 * It uses AI to determine the most appropriate department based on the issue's details.
 *
 * - routeIssueToDepartment - A function that routes the issue report to a department.
 * - RouteIssueToDepartmentInput - The input type for the routeIssueToDepartment function.
 * - RouteIssueToDepartmentOutput - The return type for the routeIssueToDepartment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DEPARTMENTS = [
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

const RouteIssueToDepartmentInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().describe('The description of the issue.'),
  category: z.string().describe('The pre-classified category of the issue (e.g., Pothole, Garbage).'),
});
export type RouteIssueToDepartmentInput = z.infer<typeof RouteIssueToDepartmentInputSchema>;

const RouteIssueToDepartmentOutputSchema = z.object({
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

export async function routeIssueToDepartment(
  input: RouteIssueToDepartmentInput
): Promise<RouteIssueToDepartmentOutput> {
  return routeIssueToDepartmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'routeIssueToDepartmentPrompt',
  input: {schema: RouteIssueToDepartmentInputSchema},
  output: {schema: RouteIssueToDepartmentOutputSchema},
  prompt: `You are an AI assistant for a city's public services. Your task is to route a new issue report to the correct department.

  Available departments:
  - Public Works (handles roads, sidewalks, infrastructure)
  - Sanitation (handles garbage, recycling, street cleaning)
  - Transportation (handles traffic signals, street signs, public transit)
  - Parks & Recreation (handles parks, public trees, playgrounds)
  - Water Department (handles water leaks, drainage, sewer issues)
  - Code Enforcement (handles property maintenance, zoning violations, graffiti)
  - Animal Control (handles stray or wild animals)
  - Police Department (handles non-emergency safety concerns, illegal activity)
  - Fire Department (handles fire hazards)
  - General Services (for issues that don't fit other categories)

  Analyze the issue's category, description, and photo to make your decision.

  Category: {{{category}}}
  Description: {{{description}}}
  Photo: {{media url=photoDataUri}}

  Choose the most appropriate department from the list and provide a brief reasoning.
`,
});

const routeIssueToDepartmentFlow = ai.defineFlow(
  {
    name: 'routeIssueToDepartmentFlow',
    inputSchema: RouteIssueToDepartmentInputSchema,
    outputSchema: RouteIssueToDepartmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
