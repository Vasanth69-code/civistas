'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { AppLogo } from "@/components/app-logo";
import { useTranslation } from "next-i18next";
import { LanguageSwitcher } from "./language-switcher";

export function CitizenLoginPageContent() {
  const { t } = useTranslation('common');

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-secondary">
      <div className="absolute top-8 left-8 flex items-center gap-4">
        <Link href="/">
          <AppLogo />
        </Link>
        <LanguageSwitcher />
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">{t('citizen_portal')}</CardTitle>
          <CardDescription>
            {t('citizen_portal_desc')}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">{t('name_label')}</Label>
            <Input id="name" type="text" placeholder="John Doe" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="mobile">{t('mobile_number_label')}</Label>
            <Input id="mobile" type="tel" placeholder="+1 (555) 123-4567" required />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full" asChild>
            <Link href="/dashboard">{t('login_register_button')}</Link>
          </Button>
           <p className="text-xs text-center text-muted-foreground">
            {t('are_you_admin')}{' '}
            <Link href="/admin/login" className="underline font-medium hover:text-primary">
              {t('admin_login_link')}
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
