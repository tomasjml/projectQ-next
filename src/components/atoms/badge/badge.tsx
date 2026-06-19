import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./badge.module.css";

const variantClass = {
  default: styles.default,
  secondary: styles.secondary,
  destructive: styles.destructive,
  outline: styles.outline,
  accent: styles.accent,
  purple: styles.purple,
  blue: styles.blue,
} as const;

export type BadgeVariant = keyof typeof variantClass;

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(styles.badge, variantClass[variant], className)}
      {...props}
    />
  );
}

export { Badge };
