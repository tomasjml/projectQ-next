import type { Metadata } from "next";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentUser } from "@/server/auth/current-user";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  // Re-check auth server-side. Page-level protection alone is never enough;
  // every mutation in the DAL re-checks too.
  const user = await getCurrentUser();

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Session</CardTitle>
          <CardDescription>
            {user
              ? `Signed in as ${user.email ?? user.name ?? "unknown user"}.`
              : "No active session. Configure an Auth.js provider to sign in."}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-[var(--color-muted-foreground)]">
          Build product surfaces under <code>src/app/(dashboard)</code> and keep
          data access in <code>src/server/dal</code>.
        </CardContent>
      </Card>
    </main>
  );
}
