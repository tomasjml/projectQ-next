import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./eyebrow.module.css";

const colorClass = {
  orange: styles.orange,
  lime: styles.lime,
  purple: styles.purple,
  blue: styles.blue,
  gray: styles.gray,
} as const;

export type EyebrowColor = keyof typeof colorClass;

export interface EyebrowProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Accent color of the kicker. Defaults to vermilion. */
  color?: EyebrowColor;
}

/**
 * The mono kicker that names a section. The `//` code-comment prefix is a
 * deliberate Qeep motif — include it in `children` when you want it.
 */
function Eyebrow({ className, color = "orange", ...props }: EyebrowProps) {
  return (
    <p
      data-slot="eyebrow"
      className={cn(styles.eyebrow, colorClass[color], className)}
      {...props}
    />
  );
}

export { Eyebrow };
