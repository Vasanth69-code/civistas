'use server';
/**
 * @fileOverview A flow for sending notifications via WhatsApp or SMS.
 *
 * - sendNotification - A function that handles sending the notification.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import axios from 'axios';
import twilio from 'twilio';
import { SendNotificationInput, SendNotificationInputSchema, SendNotificationOutput, SendNotificationOutputSchema } from './send-notification.types';

async function sendWhatsAppMessage(phone: string, message: string) {
    const data = {
        token: process.env.ULTRAMSG_TOKEN,
        to: phone,
        body: message,
    };

    await axios.post(
        `https://api.ultramsg.com/${process.env.ULTRAMSG_INSTANCE_ID}/messages/chat`,
        data
    );
}

async function sendSms(phone: string, message: string) {
    const smsClient = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH);
    await smsClient.messages.create({
        from: process.env.TWILIO_PHONE,
        to: phone,
        body: message,
    });
}

export async function sendNotification(input: SendNotificationInput): Promise<SendNotificationOutput> {
    return sendNotificationFlow(input);
}

const sendNotificationFlow = ai.defineFlow(
    {
        name: 'sendNotificationFlow',
        inputSchema: SendNotificationInputSchema,
        outputSchema: SendNotificationOutputSchema,
    },
    async (input) => {
        const { phone, hasWhatsApp, message } = input;
        try {
            if (hasWhatsApp) {
                await sendWhatsAppMessage(phone, message);
            } else {
                await sendSms(phone, message);
            }
            return { success: true, message: "Notification sent successfully." };
        } catch (error: any) {
            console.error('Notification Error:', error);
            return { success: false, error: `Failed to send notification: ${error.message}` };
        }
    }
);
