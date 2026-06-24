import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./display-heading.module.css";

const sizeClass = {
  hero: styles.hero,
  cost: styles.cost,
  panel: styles.panel,
  brand: styles.brand,
  section: styles.section,
  cta: styles.cta,
} as const;

const toneClass = {
  ink: styles.ink,
  light: styles.light,
} as const;

export type DisplayHeadingSize = keyof typeof sizeClass;
export type DisplayHeadingTone = keyof typeof toneClass;

type HeadingElement = "h1" | "h2" | "h3" | "div";

export interface DisplayHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Rendered element. Defaults to h2. */
  as?: HeadingElement;
  /** Type scale per section. */
  size?: DisplayHeadingSize;
  /** Color: ink on paper, light on dark posters. */
  tone?: DisplayHeadingTone;
}

/**
 * The big uppercase section title shared by every section. One clamped,
 * tight-tracked grotesk display; wrap a focal word in <Highlight>. Use line
 * breaks with <br /> to control the line mask as the prototype does.
 */
function DisplayHeading({
  as = "h2",
  size = "section",
  tone = "ink",
  className,
  ...props
}: DisplayHeadingProps) {
  const Comp = as;
  return (
    <Comp
      data-slot="display-heading"
      className={cn(
        styles.heading,
        sizeClass[size],
        toneClass[tone],
        className,
      )}
      {...props}
    />
  );
}

export { DisplayHeading };
