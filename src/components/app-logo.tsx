'use client';
import { Building } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

export function AppLogo({ className }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <Building className="h-6 w-6 text-primary" />
      <span className="font-headline text-xl font-bold">{t('appName')}</span>
    </div>
  );
}
