"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./tabs.module.css";

export interface TabItem {
  /** Stable value; also used as the React key. */
  value: string;
  label: React.ReactNode;
}

export interface TabsProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onChange"
> {
  items: TabItem[];
  /** Controlled selected index. */
  value: number;
  /** Fired with the next index on selection. */
  onValueChange: (index: number) => void;
  /** Accessible name for the tablist. */
  label: string;
}

/**
 * Hard-edged tablist with a real `role="tablist"` and roving arrow-key focus —
 * the accessible version of the prototype's plain buttons. Presentational only;
 * the owner renders the corresponding panel and tracks the active index.
 */
function Tabs({
  items,
  value,
  onValueChange,
  label,
  className,
  ...props
}: TabsProps) {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: React.KeyboardEvent) {
    const last = items.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = value === last ? 0 : value + 1;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = value === 0 ? last : value - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    }
    if (next !== null) {
      event.preventDefault();
      onValueChange(next);
      refs.current[next]?.focus();
    }
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn(styles.tabs, className)}
      onKeyDown={onKeyDown}
      {...props}
    >
      {items.map((item, index) => {
        const active = index === value;
        return (
          <button
            key={item.value}
            ref={(el) => {
              refs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${item.value}`}
            aria-selected={active}
            aria-controls={`tabpanel-${item.value}`}
            tabIndex={active ? 0 : -1}
            className={cn(styles.tab, active && styles.active)}
            onClick={() => onValueChange(index)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export { Tabs };
