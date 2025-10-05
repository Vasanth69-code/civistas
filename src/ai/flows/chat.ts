'use server';
/**
 * @fileOverview A conversational AI flow for the CivisAI chatbot.
 *
 * - chat - A function that handles the chat interaction.
 */

import {ai} from '@/ai/genkit';
import {ChatInput, ChatInputSchema, ChatOutput, ChatOutputSchema} from './chat.types';


export async function chat(input: ChatInput): Promise<ChatOutput> {
    return chatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatPrompt',
  input: {schema: ChatInputSchema},
  output: {schema: ChatOutputSchema},
  prompt: `
    You are a friendly assistant for the CivisAI application.
    Keep answers short and helpful.
    User query: {{{query}}}
  `,
});


const chatFlow = ai.defineFlow(
    {
        name: 'chatFlow',
        inputSchema: ChatInputSchema,
        outputSchema: ChatOutputSchema,
    },
    async (input) => {
        const {output} = await prompt(input);
        return output!;
    }
);
