import Link from "next/link";

import { Button } from "@/components/atoms/button";
import { routes } from "@/lib/routes";
import styles from "./status.module.css";

export default function NotFound() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.body}>
        The page you are looking for does not exist.
      </p>
      <Button asChild variant="outline">
        <Link href={routes.home}>Go home</Link>
      </Button>
    </main>
  );
}
