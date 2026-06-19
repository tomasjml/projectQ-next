"use client";

import { useEffect } from "react";

import { Button } from "@/components/atoms/button";
import styles from "./status.module.css";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Report to your error tracker here (server-side or via an adapter).
    console.error(error);
  }, [error]);

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Something went wrong</h1>
      <p className={styles.body}>
        An unexpected error occurred. The team has been notified.
      </p>
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}
