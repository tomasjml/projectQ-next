"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./toggle.module.css";

export interface ToggleProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "onChange" | "type"
> {
  /** Controlled on/off state. */
  checked?: boolean;
  /** Initial state when uncontrolled. */
  defaultChecked?: boolean;
  /** Fired with the next state on toggle. */
  onCheckedChange?: (checked: boolean) => void;
}

/**
 * Hard-edged switch: an ink knob slides into a purple track when on, animated
 * with the house easing. Children render as an inline mono label.
 */
const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      className,
      checked,
      defaultChecked = false,
      onCheckedChange,
      disabled,
      children,
      onClick,
      ...props
    },
    ref,
  ) => {
    const isControlled = checked !== undefined;
    const [internal, setInternal] = React.useState(defaultChecked);
    const on = isControlled ? checked : internal;

    function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
      onClick?.(event);
      if (event.defaultPrevented) return;
      const next = !on;
      if (!isControlled) setInternal(next);
      onCheckedChange?.(next);
    }

    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={on}
        disabled={disabled}
        data-state={on ? "on" : "off"}
        onClick={handleClick}
        className={cn(styles.toggle, on && styles.on, className)}
        {...props}
      >
        <span className={styles.track} aria-hidden="true" />
        {children}
      </button>
    );
  },
);
Toggle.displayName = "Toggle";

export { Toggle };
