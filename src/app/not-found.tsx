import Link from "next/link";

import { Button } from "@/components/ui/button";
import { routes } from "@/lib/routes";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-sm text-[var(--color-muted-foreground)]">
        The page you are looking for does not exist.
      </p>
      <Button asChild variant="outline">
        <Link href={routes.home}>Go home</Link>
      </Button>
    </main>
  );
}
