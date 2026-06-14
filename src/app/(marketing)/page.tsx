import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { APP_DESCRIPTION, APP_NAME } from "@/lib/constants";
import { routes } from "@/lib/routes";

const pillars = [
  {
    title: "Secure server spine",
    body: "Server Components by default, a Data Access Layer, and server-only secrets.",
  },
  {
    title: "Typed end to end",
    body: "TypeScript strict mode, Zod validation, and validated environment variables.",
  },
  {
    title: "Production ready",
    body: "Docker standalone output, observability, testing, and CI wired in.",
  },
];

export default function MarketingHomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-10 px-6 py-16">
      <section className="flex flex-col gap-4">
        <Badge variant="secondary" className="w-fit">
          Next.js 2026 boilerplate
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight">{APP_NAME}</h1>
        <p className="text-lg text-[var(--color-muted-foreground)]">
          {APP_DESCRIPTION}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href={routes.dashboard}>Open dashboard</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={routes.login}>Sign in</Link>
          </Button>
        </div>
      </section>

      <Separator />

      <section className="grid gap-4 sm:grid-cols-3">
        {pillars.map((pillar) => (
          <Card key={pillar.title}>
            <CardHeader>
              <CardTitle>{pillar.title}</CardTitle>
              <CardDescription>{pillar.body}</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-[var(--color-muted-foreground)]">
              Read the docs in <code>docs/</code>.
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
