'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { AppLogo } from "@/components/app-logo";
import { useTranslation } from "next-i18next";
import { LanguageSwitcher } from "./language-switcher";

export function AdminLoginPageContent() {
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
          <CardTitle className="text-2xl">{t('admin_login')}</CardTitle>
          <CardDescription>
            Enter your email below to login to your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full" asChild>
            <Link href="/admin/dashboard">Sign in</Link>
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Not an admin?{' '}
            <Link href="/login" className="underline font-medium hover:text-primary">
              {t('citizen_portal')}
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
