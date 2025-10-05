'use client';

import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { AppLogo } from '@/components/app-logo';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'next-i18next';
import { LanguageSwitcher } from './language-switcher';

const heroImage = PlaceHolderImages.find((image) => image.id === 'hero');

const featuresKeys = [
  'smart_capture',
  'ai_detection',
  'auto_location',
  'interactive_map',
  'real_time_analytics',
  'gamified_reputation',
];

export function HomePageContent() {
  const { t } = useTranslation('common');

  const features = featuresKeys.map(key => t(key));

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <AppLogo />
          </Link>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <LanguageSwitcher />
            <Button variant="ghost" asChild>
              <Link href="/login">{t('citizen_login')}</Link>
            </Button>
            <Button asChild>
              <Link href="/admin/login">{t('admin_login')}</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="relative h-[60vh] min-h-[500px] w-full">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
            <h1 className="font-headline text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              CivitasAI
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80 md:text-xl">
              {t('civisai_tagline')}
            </p>
            <div className="mt-8 flex gap-4">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/login">{t('start_reporting')}</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/admin/login">{t('admin_dashboard')}</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="container py-12 md:py-24 lg:py-32">
          <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col items-start space-y-4">
               <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">{t('key_features')}</div>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                {t('smarter_way')}
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                {t('smarter_way_desc')}
              </p>
            </div>
            <div className="grid gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                    <h3 className="text-lg font-bold">{feature}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t('feature_desc', { feature: feature.toLowerCase() })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-secondary py-12 md:py-24 lg:py-32">
          <div className="container text-center">
             <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              {t('how_it_works')}
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl/relaxed">
              {t('how_it_works_desc')}
            </p>
            <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-1 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>{t('report_step_title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{t('report_step_desc')}</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle>{t('resolve_step_title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{t('resolve_step_desc')}</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle>{t('review_step_title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{t('review_step_desc')}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t">
        <div className="container flex h-16 items-center justify-between">
          <p className="text-sm text-muted-foreground">{t('all_rights_reserved')}</p>
          <AppLogo />
        </div>
      </footer>
    </div>
  );
}
