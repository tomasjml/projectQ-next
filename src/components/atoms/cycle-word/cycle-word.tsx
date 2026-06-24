"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import styles from "./cycle-word.module.css";

export interface CycleWordProps extends Omit<
  React.HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  /** Words to cycle through. */
  words: string[];
  /** Controlled index. When provided, the component does not auto-advance. */
  index?: number;
  /** Auto-advance interval (seconds) when uncontrolled. */
  interval?: number;
}

/**
 * Swaps a single inline word with a short cross-fade — the brand headline's
 * "INFINITE → COFFEE → BARBER …" cycler. Controlled (synced to the template
 * tabs) or self-cycling. Reserves min-width so the headline doesn't reflow.
 */
function CycleWord({
  words,
  index,
  interval = 2.6,
  className,
  ...props
}: CycleWordProps) {
  const reduced = usePrefersReducedMotion();
  const controlled = index !== undefined;
  const [auto, setAuto] = React.useState(0);
  const active = controlled ? index! % words.length : auto;
  const [shown, setShown] = React.useState(active);
  const [fading, setFading] = React.useState(false);

  React.useEffect(() => {
    if (controlled || reduced || words.length < 2) return;
    const id = setInterval(
      () => setAuto((i) => (i + 1) % words.length),
      interval * 1000,
    );
    return () => clearInterval(id);
  }, [controlled, reduced, words.length, interval]);

  React.useEffect(() => {
    if (active === shown) return;
    if (reduced) {
      setShown(active);
      return;
    }
    setFading(true);
    const id = setTimeout(() => {
      setShown(active);
      setFading(false);
    }, 160);
    return () => clearTimeout(id);
  }, [active, shown, reduced]);

  return (
    <span
      className={cn(styles.cycle, fading && styles.fading, className)}
      {...props}
    >
      {words[shown]}
    </span>
  );
}

export { CycleWord };
