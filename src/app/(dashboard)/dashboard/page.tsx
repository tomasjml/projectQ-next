import type { Metadata } from "next";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/atoms/card";
import { getCurrentUser } from "@/server/auth/current-user";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  // Re-check auth server-side. Page-level protection alone is never enough;
  // every mutation in the DAL re-checks too.
  const user = await getCurrentUser();

  return (
    <main className={styles.main}>
      <h1 className={styles.heading}>Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Session</CardTitle>
          <CardDescription>
            {user
              ? `Signed in as ${user.email ?? user.name ?? "unknown user"}.`
              : "No active session. Configure an Auth.js provider to sign in."}
          </CardDescription>
        </CardHeader>
        <CardContent className={styles.cardBody}>
          Build product surfaces under <code>src/app/(dashboard)</code> and keep
          data access in <code>src/server/dal</code>.
        </CardContent>
      </Card>
    </main>
  );
}
