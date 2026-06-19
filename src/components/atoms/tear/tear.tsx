import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./tear.module.css";

const toneClass = {
  dark: styles.dark,
  paper: styles.paper,
} as const;

export type TearTone = keyof typeof toneClass;

export interface TearProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Band color the tear sits on. */
  tone?: TearTone;
}

/**
 * Ticket-tear divider — a row of half-circle punches reading as the line where
 * you'd rip a ticket stub free. Decorative; bridges alternating sections.
 */
function Tear({ className, tone = "dark", ...props }: TearProps) {
  return (
    <div
      role="separator"
      aria-hidden="true"
      className={cn(styles.tear, toneClass[tone], className)}
      {...props}
    />
  );
}

export { Tear };
