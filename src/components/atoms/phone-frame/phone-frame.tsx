import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./phone-frame.module.css";

const shapeClass = {
  /** Clipped top-right corner (Qeep ticket cut) — used inline in panels. */
  clip: styles.clip,
  /** Rounded device chrome — used for the showcase phones. */
  round: styles.round,
} as const;

export type PhoneFrameShape = keyof typeof shapeClass;

export interface PhoneFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: PhoneFrameShape;
  /** Optional inner-screen className for theming the screen surface. */
  screenClassName?: string;
  children: React.ReactNode;
}

/**
 * The device shell re-used wherever the product is shown on a phone (builder,
 * QR scene, brand showcase). One frame, swappable screen content — keeps the
 * three mockups consistent instead of three bespoke phones. Decorative.
 */
function PhoneFrame({
  shape = "round",
  className,
  screenClassName,
  children,
  ...props
}: PhoneFrameProps) {
  return (
    <div
      className={cn(styles.phone, shapeClass[shape], className)}
      aria-hidden="true"
      {...props}
    >
      <div className={cn(styles.screen, screenClassName)}>{children}</div>
    </div>
  );
}

export { PhoneFrame };
