import { clsx, type ClassValue } from "clsx";

/**
 * Join class names conditionally. clsx handles conditional and falsy values.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
