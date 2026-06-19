import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./ticket.module.css";

export interface TicketProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kicker row, e.g. "Now serving". */
  label?: string;
  /** The ticket number, e.g. "046". */
  number: string;
  /** Index of the digit to accent in vermilion. */
  accentIndex?: number;
  /** Subtitle row, e.g. "Thank you for waiting". */
  caption?: string;
  /** Pin it at a hand-placed tilt. */
  tilt?: boolean;
}

/**
 * The paper number ticket — warm stock, perforation notches, a tabular number
 * with one vermilion accent digit, and a faux barcode. The system's signature
 * queue artifact. Decorative by default (aria-hidden).
 */
function Ticket({
  label = "Now serving",
  number,
  accentIndex,
  caption = "Thank you for waiting",
  tilt = false,
  className,
  ...props
}: TicketProps) {
  const digits = number.split("");
  return (
    <div
      aria-hidden="true"
      className={cn(styles.ticket, tilt && styles.tilt, className)}
      {...props}
    >
      <div className={styles.top}>{label}</div>
      <div className={styles.number}>
        {digits.map((digit, index) =>
          index === accentIndex ? (
            <em key={index} className={styles.accent}>
              {digit}
            </em>
          ) : (
            <span key={index}>{digit}</span>
          ),
        )}
      </div>
      {caption ? <div className={styles.caption}>{caption}</div> : null}
      <div className={styles.barcode} />
    </div>
  );
}

export { Ticket };
