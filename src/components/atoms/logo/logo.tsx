import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./logo.module.css";

export interface LogoProps extends React.SVGAttributes<SVGSVGElement> {
  /** Accessible name; rendered as the SVG <title>. */
  title?: string;
}

/**
 * The wordmark — a pixel-grotesk "qeep" with one vermilion accent square that
 * doubles as a customer hopping through the queue (animated by the header).
 * `currentColor` drives the glyph, so set `color` on the parent (ink on paper,
 * paper on the dark footer).
 */
function Logo({ className, title = "qeep", ...props }: LogoProps) {
  return (
    <svg
      viewBox="0 0 30 14"
      role="img"
      aria-label={title}
      className={cn(styles.logo, className)}
      {...props}
    >
      <title>{title}</title>
      <path
        d="M0 1L1 0L6 0L6 14L4 14L4 10L0 10ZM2 2L4 2L4 8L2 8ZM8 0L13 0L14 1L14 6L10 6L10 8L14 8L14 10L8 10ZM10 2L12 2L12 4L10 4ZM16 1L17 0L22 0L22 6L18 6L18 8L22 8L22 10L16 10ZM18 2L20 2L20 4L18 4ZM30 10L26 10L26 14L24 14L24 0L29 0L30 1ZM28 8L26 8L26 2L28 2Z"
        fill="currentColor"
        fillRule="evenodd"
      />
      <rect
        className={styles.accent}
        x="2.25"
        y="6.5"
        width="1.5"
        height="1.5"
        fill="var(--orange)"
      />
    </svg>
  );
}

export { Logo };
