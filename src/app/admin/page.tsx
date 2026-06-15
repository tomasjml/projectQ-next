import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/server/auth/current-user";
import { routes } from "@/lib/routes";
import styles from "./page.module.css";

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
    <main className={styles.main}>
      <h1 className={styles.heading}>Admin</h1>
      <p className={styles.body}>
        Restricted area. Enforce role and organization checks close to the Data
        Access Layer before exposing any data here.
      </p>
    </main>
  );
}
