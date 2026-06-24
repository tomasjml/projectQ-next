"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useReveal } from "@/hooks/use-reveal";
import styles from "./reveal.module.css";

const variantClass = {
  up: styles.up,
  scale: styles.scale,
} as const;

export type RevealVariant = keyof typeof variantClass;

export interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Motion the element settles from. `up` slides, `scale` zooms. */
  variant?: RevealVariant;
  /** Visibility threshold passed to the observer. */
  threshold?: number;
  /** Stagger this item's transition (seconds). */
  delay?: number;
}

/**
 * Scroll-reveal wrapper. Holds its child below/scaled until it enters the
 * viewport, then settles it with the house easing. Honors reduced motion via
 * the global CSS reset, so no JS gate is needed for the transition itself.
 */
function Reveal({
  className,
  variant = "up",
  threshold = 0.12,
  delay,
  style,
  children,
  ...props
}: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold });
  return (
    <div
      ref={ref}
      className={cn(
        styles.reveal,
        variantClass[variant],
        visible && styles.visible,
        className,
      )}
      style={delay ? { ...style, transitionDelay: `${delay}s` } : style}
      {...props}
    >
      {children}
    </div>
  );
}

export { Reveal };
