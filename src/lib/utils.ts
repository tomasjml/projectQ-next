import { clsx, type ClassValue } from "clsx";

/**
 * Join class names conditionally. Pure CSS / CSS Modules project — no Tailwind,
 * so no class-merging is needed; clsx handles conditional and falsy values.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
