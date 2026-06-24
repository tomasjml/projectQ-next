import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./panel.module.css";

const toneClass = {
  light: styles.light,
  dark: styles.dark,
} as const;

export type PanelTone = keyof typeof toneClass;

export interface PanelProps extends React.HTMLAttributes<HTMLElement> {
  /** Text column content: eyebrow, heading, copy, CTA. */
  text: React.ReactNode;
  /** Visual column content (builder, QR scene, etc.). */
  visual: React.ReactNode;
  /** Light paper panel or dark poster. */
  tone?: PanelTone;
  /** Place the visual on the left, text on the right. */
  flip?: boolean;
  /** Draw the graph-paper grid backdrop. */
  grid?: boolean;
}

/**
 * Zig-zag marketing panel: a two-column text/visual split. `tone` and `flip`
 * are props — not inline overrides — so the dark poster and the mirrored layout
 * come from the design system instead of per-instance styles.
 */
function Panel({
  text,
  visual,
  tone = "light",
  flip = false,
  grid = false,
  className,
  ...props
}: PanelProps) {
  return (
    <section
      className={cn(
        styles.panel,
        toneClass[tone],
        flip && styles.flip,
        grid && "grid-bg",
        className,
      )}
      {...props}
    >
      <div className={styles.inner}>
        <div className={styles.text}>{text}</div>
        <div className={styles.visual}>{visual}</div>
      </div>
    </section>
  );
}

export { Panel };
