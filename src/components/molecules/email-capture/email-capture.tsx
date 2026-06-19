"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./email-capture.module.css";

export interface EmailCaptureProps extends Omit<
  React.FormHTMLAttributes<HTMLFormElement>,
  "onSubmit"
> {
  /** Called with the trimmed email value on submit. */
  onSubmitEmail?: (email: string) => void;
  placeholder?: string;
  /** Submit affordance — defaults to an arrow glyph. */
  buttonLabel?: React.ReactNode;
  /** Accessible label for the submit button. */
  submitLabel?: string;
  defaultValue?: string;
  name?: string;
  /** Accessible label for the email input. */
  inputLabel?: string;
}

/**
 * The Qeep email-capture block: a solid purple field with white mono text and a
 * welded black submit that flips orange on hover. Input + button share one
 * clipped corner via the wrapper.
 */
function EmailCapture({
  className,
  onSubmitEmail,
  placeholder = "ex: owner@yourbiz.com",
  buttonLabel = "↗",
  submitLabel = "Submit",
  inputLabel = "Email address",
  defaultValue,
  name = "email",
  ...formProps
}: EmailCaptureProps) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get(name) ?? "").trim();
    onSubmitEmail?.(email);
  }

  return (
    <form
      className={cn(styles.wrap, className)}
      onSubmit={handleSubmit}
      {...formProps}
    >
      <input
        className={styles.input}
        type="email"
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-label={inputLabel}
      />
      <button className={styles.button} type="submit" aria-label={submitLabel}>
        {buttonLabel}
      </button>
    </form>
  );
}

export { EmailCapture };
