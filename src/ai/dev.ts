import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-issue-severity.ts';
import '@/ai/flows/tag-civic-issue.ts';
import '@/ai/flows/generate-issue-description.ts';
import '@/ai/flows/classify-civic-issue.ts';
import '@/ai/flows/route-issue-to-department.ts';
import '@/ai/flows/chat.ts';
import '@/ai/flows/send-notification.ts';
