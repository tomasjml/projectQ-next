import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./queue-status.module.css";

export interface QueueStatusProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kicker, e.g. "Your position". */
  label: React.ReactNode;
  /** The big tabular number, e.g. "4" or "Nº 047". */
  number: React.ReactNode;
  /** Wait estimate, e.g. "~8 min wait". */
  wait?: React.ReactNode;
  /** Progress 0–100; renders a fill bar when provided. */
  progress?: number;
}

/**
 * The queue-number motif factored into one primitive (label / number / wait /
 * optional progress). Re-used across every phone screen and live demo so the
 * "position in line" narrative stays visually consistent. Colors inherit from
 * the surrounding theme (set via `color`/background on the parent box).
 */
function QueueStatus({
  label,
  number,
  wait,
  progress,
  className,
  ...props
}: QueueStatusProps) {
  return (
    <div className={cn(styles.box, className)} {...props}>
      <div className={styles.label}>{label}</div>
      <div className={styles.number}>{number}</div>
      {wait ? <div className={styles.wait}>{wait}</div> : null}
      {typeof progress === "number" ? (
        <div className={styles.bar}>
          <div
            className={styles.fill}
            style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
          />
        </div>
      ) : null}
    </div>
  );
}

export { QueueStatus };
