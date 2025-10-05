import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { AppLogo } from "@/components/app-logo";

export default function CitizenLoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-secondary">
       <div className="absolute top-8 left-8">
        <Link href="/">
          <AppLogo />
        </Link>
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Citizen Portal</CardTitle>
          <CardDescription>
            Enter your name and mobile number to access your dashboard or report an issue.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" type="text" placeholder="John Doe" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="mobile">Mobile Number</Label>
            <Input id="mobile" type="tel" placeholder="+1 (555) 123-4567" required />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full" asChild>
            <Link href="/dashboard">Login / Register</Link>
          </Button>
           <p className="text-xs text-center text-muted-foreground">
            Are you an administrator?{' '}
            <Link href="/admin/login" className="underline font-medium hover:text-primary">
              Admin Login
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
