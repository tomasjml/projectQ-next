"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./email-capture.module.css";

const layoutClass = {
  inline: styles.inline,
  stacked: styles.stacked,
} as const;

const toneClass = {
  brand: styles.brand,
  ghost: styles.ghost,
} as const;

export type EmailCaptureLayout = keyof typeof layoutClass;
export type EmailCaptureTone = keyof typeof toneClass;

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
  /** `inline` welds a field + arrow button; `stacked` is full-width. */
  layout?: EmailCaptureLayout;
  /** `brand` is the solid purple field; `ghost` is translucent for dark CTAs. */
  tone?: EmailCaptureTone;
  /** Helper line shown under the field. */
  note?: React.ReactNode;
  /** Replaces the form with this confirmation after a successful submit. */
  successMessage?: React.ReactNode;
}

/**
 * The Qeep email-capture block. `inline` welds a purple field to an arrow
 * submit (hero); `stacked` goes full-width for the CTA poster, where the
 * `ghost` tone makes the field translucent on the purple ground. Shows a mono
 * success line in place of the form once submitted.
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
  layout = "inline",
  tone = "brand",
  note,
  successMessage,
  ...formProps
}: EmailCaptureProps) {
  const [submitted, setSubmitted] = React.useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get(name) ?? "").trim();
    onSubmitEmail?.(email);
    if (successMessage) setSubmitted(true);
  }

  if (submitted && successMessage) {
    return (
      <p className={cn(styles.success, toneClass[tone])} role="status">
        {successMessage}
      </p>
    );
  }

  return (
    <div className={cn(styles.holder, className)}>
      <form
        className={cn(styles.wrap, layoutClass[layout], toneClass[tone])}
        onSubmit={handleSubmit}
        {...formProps}
      >
        <input
          className={styles.input}
          type="email"
          name={name}
          required
          defaultValue={defaultValue}
          placeholder={placeholder}
          aria-label={inputLabel}
        />
        <button
          className={styles.button}
          type="submit"
          aria-label={submitLabel}
        >
          {buttonLabel}
        </button>
      </form>
      {note ? <p className={styles.note}>{note}</p> : null}
    </div>
  );
}

export { EmailCapture };
