"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./faq.module.css";

export interface FaqItem {
  /** Stable id; falls back to the index. */
  id?: string;
  question: React.ReactNode;
  answer: React.ReactNode;
}

export interface FaqProps extends React.HTMLAttributes<HTMLDivElement> {
  items: FaqItem[];
  /** Index open on mount. `null` (default) opens none. */
  defaultOpenIndex?: number | null;
}

/**
 * Single-open accordion built from hairline-ruled rows. Opening an item indents
 * and tints it; the mono "+" rotates into an "×". CSS-only collapse.
 */
function Faq({
  items,
  defaultOpenIndex = null,
  className,
  ...props
}: FaqProps) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(
    defaultOpenIndex,
  );
  const baseId = React.useId();

  return (
    <div className={cn(styles.faq, className)} {...props}>
      {items.map((item, index) => {
        const open = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div
            key={item.id ?? index}
            className={cn(styles.item, open && styles.open)}
          >
            <button
              id={buttonId}
              type="button"
              className={styles.question}
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span>{item.question}</span>
              <span className={styles.arrow} aria-hidden="true">
                +
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={styles.answer}
            >
              <div className={styles.answerInner}>{item.answer}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export { Faq };
