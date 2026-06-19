"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Label } from "@/components/atoms/label";
import { Input, type InputProps } from "@/components/atoms/input";
import styles from "./field.module.css";

export interface FieldProps extends Omit<InputProps, "id"> {
  /** Visible field label. */
  label: React.ReactNode;
  /** Optional helper text shown under the input. */
  description?: React.ReactNode;
  /** Error message; when present the input is marked invalid and tinted. */
  error?: React.ReactNode;
  /** Field id; auto-generated when omitted. */
  id?: string;
  /** Append a required marker to the label. */
  required?: boolean;
  /** Class applied to the wrapping element. */
  className?: string;
}

/**
 * A labelled form field: Label + Input + helper/error text, wired together with
 * the right `htmlFor`, `aria-describedby` and `aria-invalid` for accessibility.
 */
function Field({
  label,
  description,
  error,
  id,
  required,
  className,
  ...inputProps
}: FieldProps) {
  const reactId = React.useId();
  const fieldId = id ?? reactId;
  const descId = description ? `${fieldId}-description` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;

  return (
    <div className={cn(styles.field, className)}>
      <Label htmlFor={fieldId}>
        {label}
        {required ? (
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        ) : null}
      </Label>
      <Input
        id={fieldId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={cn(descId, errorId) || undefined}
        {...inputProps}
      />
      {error ? (
        <p id={errorId} role="alert" className={styles.error}>
          {error}
        </p>
      ) : description ? (
        <p id={descId} className={styles.description}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

export { Field };
