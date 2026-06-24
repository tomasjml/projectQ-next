"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import styles from "./flip-word.module.css";

export interface FlipWordProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Resting face (vermilion). */
  front: React.ReactNode;
  /** Revealed face (lime). */
  back: React.ReactNode;
  /** Seconds between auto-flips when idle. 0 disables the loop. */
  interval?: number;
}

/**
 * The hero's WAIT⇄STAY block: a clipped color word that flips on hover, focus,
 * click/Enter/Space, and on a gentle idle loop. Operable as a real button —
 * keyboard handlers back the role, fixing the prototype's mouse-only version.
 */
function FlipWord({
  front,
  back,
  interval = 5.4,
  className,
  onMouseEnter,
  onMouseLeave,
  onClick,
  onKeyDown,
  ...props
}: FlipWordProps) {
  const reduced = usePrefersReducedMotion();
  const [stay, setStay] = React.useState(false);
  const hovering = React.useRef(false);

  React.useEffect(() => {
    if (reduced || interval <= 0) return;
    const id = setInterval(() => {
      if (hovering.current) return;
      setStay(true);
      setTimeout(() => {
        if (!hovering.current) setStay(false);
      }, 1700);
    }, interval * 1000);
    return () => clearInterval(id);
  }, [reduced, interval]);

  return (
    <span
      role="button"
      tabIndex={0}
      aria-pressed={stay}
      title="Tap me"
      className={cn(styles.flip, stay && styles.stay, className)}
      onMouseEnter={(e) => {
        hovering.current = true;
        setStay(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        hovering.current = false;
        setStay(false);
        onMouseLeave?.(e);
      }}
      onClick={(e) => {
        setStay((s) => !s);
        onClick?.(e);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setStay((s) => !s);
        }
        onKeyDown?.(e);
      }}
      {...props}
    >
      <span className={cn(styles.face, styles.front)}>{front}</span>
      <span className={cn(styles.face, styles.back)} aria-hidden="true">
        {back}
      </span>
    </span>
  );
}

export { FlipWord };
