import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./badge.module.css";

const variantClass = {
  default: styles.default,
  secondary: styles.secondary,
  destructive: styles.destructive,
  outline: styles.outline,
} as const;

export type BadgeVariant = keyof typeof variantClass;

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: BadgeVariant;
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(styles.badge, variantClass[variant], className)}
      {...props}
    />
  );
}

export { Badge };
