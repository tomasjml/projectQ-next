import type { User } from "@/server/db/schema";

let counter = 0;

/**
 * Deterministic test-data factory for users.
 * Override any field via `overrides`.
 */
export function makeUser(overrides: Partial<User> = {}): User {
  counter += 1;
  const now = new Date();

  return {
    id: `00000000-0000-0000-0000-${String(counter).padStart(12, "0")}`,
    email: `user${counter}@example.com`,
    name: `Test User ${counter}`,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}
