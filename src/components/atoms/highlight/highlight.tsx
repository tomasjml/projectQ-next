import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./highlight.module.css";

const variantClass = {
  orange: styles.orange,
  purple: styles.purple,
  lime: styles.lime,
} as const;

export type HighlightVariant = keyof typeof variantClass;

export interface HighlightProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Tone of the highlight. Convention: orange = problem/urgency,
   * purple = brand action, lime = positive payoff.
   */
  variant?: HighlightVariant;
}

/**
 * Wraps exactly one word inside a headline in a clipped color block — the
 * section's focal anchor. Use inline with display type.
 */
function Highlight({
  className,
  variant = "orange",
  ...props
}: HighlightProps) {
  return (
    <span
      data-slot="highlight"
      className={cn(styles.highlight, variantClass[variant], className)}
      {...props}
    />
  );
}

export { Highlight };
