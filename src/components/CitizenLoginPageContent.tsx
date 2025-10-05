'use client';

import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { AppLogo } from "@/components/app-logo";
import LanguageSwitcher from "./LanguageSwitcher";

export function CitizenLoginPageContent() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-secondary">
      <div className="absolute top-8 left-8">
        <Link href="/">
          <AppLogo />
        </Link>
      </div>
      <div className="absolute top-8 right-8">
        <LanguageSwitcher />
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">{t('citizen_login_title')}</CardTitle>
          <CardDescription>
            {t('citizen_login_subtitle')}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">{t('citizen_login_name_label')}</Label>
            <Input id="name" type="text" placeholder="John Doe" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="mobile">{t('citizen_login_mobile_label')}</Label>
            <Input id="mobile" type="tel" placeholder="+1 (555) 123-4567" required />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full" asChild>
            <Link href="/dashboard">{t('citizen_login_button')}</Link>
          </Button>
           <p className="text-xs text-center text-muted-foreground">
            {t('citizen_login_admin_prompt')}{' '}
            <Link href="/admin/login" className="underline font-medium hover:text-primary">
              {t('citizen_login_admin_link')}
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
