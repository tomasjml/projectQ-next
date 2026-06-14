import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/server/auth/current-user";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Admin",
};

export default async function AdminPage() {
  const user = await getCurrentUser();

  // Example of server-side gating. Add a real role check near the DAL.
  if (!user) {
    redirect(routes.login);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Admin</h1>
      <p className="text-[var(--color-muted-foreground)]">
        Restricted area. Enforce role and organization checks close to the Data
        Access Layer before exposing any data here.
      </p>
    </main>
  );
}
