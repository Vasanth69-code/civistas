import type {Metadata} from 'next';
import '../globals.css';
import { Toaster } from "@/components/ui/toaster"
import { i18n } from '../../../next-i18next.config.mjs';
import { I18nextProvider } from 'react-i18next';
import createI18nextClient from '@/i18n/client';

export const metadata: Metadata = {
  title: 'CivitasAI',
  description: 'A revolutionary platform for citizens to report civic issues and for governments to resolve them efficiently.',
};

export default function RootLayout({
  children,
  params: { locale }
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  const { i18n: i18nInstance } = createI18nextClient(locale);
  return (
    <html lang={locale} suppressHydrationWarning>
       <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <I18nextProvider i18n={i18nInstance}>
          {children}
          <Toaster />
        </I18nextProvider>
      </body>
    </html>
  );
}