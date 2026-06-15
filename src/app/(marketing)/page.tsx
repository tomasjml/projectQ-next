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
import styles from "./page.module.css";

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
    <main className={styles.main}>
      <section className={styles.hero}>
        <Badge variant="secondary" className={styles.badge}>
          Next.js 2026 boilerplate
        </Badge>
        <h1 className={styles.title}>{APP_NAME}</h1>
        <p className={styles.subtitle}>{APP_DESCRIPTION}</p>
        <div className={styles.actions}>
          <Button asChild>
            <Link href={routes.dashboard}>Open dashboard</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={routes.login}>Sign in</Link>
          </Button>
        </div>
      </section>

      <Separator />

      <section className={styles.grid}>
        {pillars.map((pillar) => (
          <Card key={pillar.title}>
            <CardHeader>
              <CardTitle>{pillar.title}</CardTitle>
              <CardDescription>{pillar.body}</CardDescription>
            </CardHeader>
            <CardContent className={styles.cardBody}>
              Read the docs in <code>docs/</code>.
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
