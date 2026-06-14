import "server-only";

import { eq } from "drizzle-orm";

import { db } from "@/server/db";
import { users } from "@/server/db/schema";
import { getCurrentUser } from "@/server/auth/current-user";

/**
 * Data Access Layer: the only place that talks to the database for `users`.
 * Every function authenticates (and where relevant authorizes) before querying.
 */
export async function getUserById(userId: string) {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    throw new Error("Unauthorized");
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  return result[0] ?? null;
}
