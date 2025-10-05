import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { AppLogo } from '@/components/app-logo';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

const heroImage = PlaceHolderImages.find((image) => image.id === 'hero');

const features = [
  'Smart photo/video capture',
  'AI-powered issue detection',
  'Automatic location detection',
  'Interactive map display',
  'Real-time analytics',
  'Gamified reputation system',
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <AppLogo />
          </Link>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Citizen Login</Link>
            </Button>
            <Button asChild>
              <Link href="/admin/login">Admin Login</Link>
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
              Empowering citizens and smart cities. Report issues, track progress, and build a better community together.
            </p>
            <div className="mt-8 flex gap-4">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/login">Start Reporting</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/admin/login">Admin Dashboard</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="container py-12 md:py-24 lg:py-32">
          <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col items-start space-y-4">
               <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                A Smarter Way to Manage Civic Issues
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                CivitasAI uses cutting-edge technology to create a seamless experience for both citizens and municipal administrators.
              </p>
            </div>
            <div className="grid gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                    <h3 className="text-lg font-bold">{feature}</h3>
                    <p className="text-sm text-muted-foreground">
                      Our system streamlines {feature.toLowerCase()} to ensure efficiency and transparency.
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
              How It Works
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl/relaxed">
              A simple three-step process for a more responsive city.
            </p>
            <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-1 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>1. Report</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Snap a photo of a civic issue. Our AI analyzes it, and you can add details.</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle>2. Resolve</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Municipal teams are notified instantly, track the issue, and work on a resolution.</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle>3. Review</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Get real-time updates and see the positive impact of your contribution to your community.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t">
        <div className="container flex h-16 items-center justify-between">
          <p className="text-sm text-muted-foreground">&copy; 2024 CivitasAI. All rights reserved.</p>
          <AppLogo />
        </div>
      </footer>
    </div>
  );
}
