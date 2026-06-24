import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./feature-card.module.css";

const toneClass = {
  lime: styles.lime,
  blue: styles.blue,
  purple: styles.purple,
  orange: styles.orange,
  dark: styles.dark,
  off: styles.off,
} as const;

const spanClass = {
  1: undefined,
  2: styles.span2,
  3: styles.span3,
  6: styles.span6,
} as const;

export type FeatureCardTone = keyof typeof toneClass;
export type FeatureCardSpan = keyof typeof spanClass;

export interface FeatureCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: React.ReactNode;
  /** Mono kicker, e.g. "// retention". */
  tag?: React.ReactNode;
  /** Body copy under the title/demo. */
  description?: React.ReactNode;
  /** Watermark index shown bottom-right, e.g. "A1". */
  index?: string;
  /** Color fill. */
  tone?: FeatureCardTone;
  /** Grid columns to span on the 6-col rail. */
  span?: FeatureCardSpan;
  /** Lay title + copy and the demo side-by-side (the wide "F6" card). */
  row?: boolean;
  /** Live demo slot. Column: between title and copy. Row: beside the copy. */
  children?: React.ReactNode;
}

/**
 * A bento tile on the features rail. Distinct anatomy from `Card` (color fill,
 * watermark index, demo slot, grid span) — so it's its own molecule rather than
 * a `Card` variant. Lifts on hover; the watermark drifts up with it.
 */
function FeatureCard({
  title,
  tag,
  description,
  index,
  tone = "off",
  span = 1,
  row = false,
  className,
  children,
  ...props
}: FeatureCardProps) {
  return (
    <div
      className={cn(
        styles.card,
        toneClass[tone],
        spanClass[span],
        row && styles.row,
        className,
      )}
      data-idx={index}
      {...props}
    >
      {row ? (
        <>
          <div className={styles.body}>
            <h3 className={styles.title}>{title}</h3>
            {description ? <p className={styles.desc}>{description}</p> : null}
          </div>
          {children ? <div className={styles.demo}>{children}</div> : null}
        </>
      ) : (
        <div className={styles.body}>
          <h3 className={styles.title}>{title}</h3>
          {children ? <div className={styles.demo}>{children}</div> : null}
          {description ? <p className={styles.desc}>{description}</p> : null}
        </div>
      )}
      {tag ? <div className={styles.tag}>{tag}</div> : null}
    </div>
  );
}

export { FeatureCard };
