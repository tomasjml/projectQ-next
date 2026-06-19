import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./pill.module.css";

export interface PillProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Mono label segment (e.g. "In line"). */
  label: React.ReactNode;
  /** Value segment (e.g. "Nº 07"). */
  value: React.ReactNode;
  /** Paint the value cell lime — used when it ticks / is "now serving". */
  highlight?: boolean;
}

/**
 * Queue status pill — an ink mono label welded to a value cell. A working prop
 * of the product's meta-narrative (position in line, now serving).
 */
function Pill({
  className,
  label,
  value,
  highlight = false,
  ...props
}: PillProps) {
  return (
    <div data-slot="pill" className={cn(styles.pill, className)} {...props}>
      <span className={styles.label}>{label}</span>
      <span className={cn(styles.value, highlight && styles.highlight)}>
        {value}
      </span>
    </div>
  );
}

export { Pill };
