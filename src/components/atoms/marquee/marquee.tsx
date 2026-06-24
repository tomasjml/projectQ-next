import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./marquee.module.css";

export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Items to scroll. Rendered twice for a seamless loop. */
  items: React.ReactNode[];
  /** Seconds for one full loop. */
  speed?: number;
  /** Show the vermilion square before each item. */
  bullets?: boolean;
}

/**
 * Black announcement ticker — mono caps scrolling right→left, paused on hover.
 * Pure CSS animation (respects the global reduced-motion reset), so it stays a
 * Server Component. The track is duplicated so the loop never shows a seam.
 */
function Marquee({
  items,
  speed = 20,
  bullets = true,
  className,
  style,
  ...props
}: MarqueeProps) {
  const loop = [...items, ...items];
  return (
    <div
      className={cn(styles.marquee, className)}
      style={
        { ...style, "--marquee-speed": `${speed}s` } as React.CSSProperties
      }
      {...props}
    >
      <div className={styles.inner}>
        {loop.map((item, index) => (
          <span
            className={styles.item}
            key={index}
            aria-hidden={index >= items.length}
          >
            {bullets ? (
              <span className={styles.dot} aria-hidden="true" />
            ) : null}
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export { Marquee };
