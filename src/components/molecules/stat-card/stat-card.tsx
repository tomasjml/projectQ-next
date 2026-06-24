import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./stat-card.module.css";

const accentClass = {
  orange: styles.orange,
  purple: styles.purple,
  lime: styles.lime,
} as const;

export type StatCardAccent = keyof typeof accentClass;

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Corner index, e.g. "/01". */
  index?: string;
  /** Caption under the figure. */
  label: React.ReactNode;
  /** Accent color of the emphasized figure. */
  accent?: StatCardAccent;
  /** The mega figure — typically a CountUp plus an <em> accent unit. */
  children: React.ReactNode;
}

/**
 * A mega statistic cell for the dark "Cost" poster: oversized figure, mono
 * index, caption, and a lime wipe that flips the cell on hover. Borders are
 * owned by the surrounding grid so the cells share single rules.
 */
function StatCard({
  index,
  label,
  accent = "orange",
  className,
  children,
  ...props
}: StatCardProps) {
  return (
    <div className={cn(styles.stat, accentClass[accent], className)} {...props}>
      {index ? <div className={styles.index}>{index}</div> : null}
      <div className={styles.number}>{children}</div>
      <div className={styles.label}>{label}</div>
    </div>
  );
}

export { StatCard };
