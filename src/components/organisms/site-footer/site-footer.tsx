import * as React from "react";

import { cn } from "@/lib/utils";
import { Logo } from "@/components/atoms/logo";
import styles from "./site-footer.module.css";

export interface SiteFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Copyright / tagline line. */
  note: string;
  /** Optional secondary link (e.g. the arcade). */
  link?: { label: string; href: string };
}

/**
 * Dark footer: the wordmark in paper, an optional accent link, and a mono
 * copyright line. Pure presentation — a Server Component.
 */
function SiteFooter({ note, link, className, ...props }: SiteFooterProps) {
  return (
    <footer className={cn(styles.footer, className)} {...props}>
      <div className={styles.logoWrap}>
        <Logo className={styles.logo} />
      </div>
      {link ? (
        <a href={link.href} className={styles.link}>
          {link.label}
        </a>
      ) : null}
      <p className={styles.note}>{note}</p>
    </footer>
  );
}

export { SiteFooter };
