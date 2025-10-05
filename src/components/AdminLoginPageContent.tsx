'use client';

import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { AppLogo } from "@/components/app-logo";
import LanguageSwitcher from "./LanguageSwitcher";

export function AdminLoginPageContent() {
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
          <CardTitle className="text-2xl">{t('admin_login_title')}</CardTitle>
          <CardDescription>
            {t('admin_login_subtitle')}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">{t('admin_login_email_label')}</Label>
            <Input id="email" type="email" placeholder="m@example.com" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">{t('admin_login_password_label')}</Label>
            <Input id="password" type="password" required />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full" asChild>
            <Link href="/admin/dashboard">{t('admin_login_button')}</Link>
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            {t('admin_login_citizen_prompt')}{' '}
            <Link href="/login" className="underline font-medium hover:text-primary">
              {t('admin_login_citizen_link')}
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
