import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./input.module.css";

const toneClass = {
  default: undefined,
  brand: styles.brand,
} as const;

export type InputTone = keyof typeof toneClass;

export interface InputProps extends React.ComponentProps<"input"> {
  /**
   * `default` is a paper field with an ink stroke; `brand` is the solid purple
   * block with white mono text from the Qeep forms spec.
   */
  tone?: InputTone;
}

function Input({ className, type, tone = "default", ...props }: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(styles.input, toneClass[tone], className)}
      {...props}
    />
  );
}

export { Input };
