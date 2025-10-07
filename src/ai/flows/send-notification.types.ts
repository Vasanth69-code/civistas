import { z } from 'genkit';

export const SendNotificationInputSchema = z.object({
  phone: z.string().describe("The user's phone number."),
  hasWhatsApp: z.boolean().describe("Whether the user has a WhatsApp account."),
  message: z.string().describe("The message content to be sent."),
});
export type SendNotificationInput = z.infer<typeof SendNotificationInputSchema>;

export const SendNotificationOutputSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  error: z.string().optional(),
});
export type SendNotificationOutput = z.infer<typeof SendNotificationOutputSchema>;
