# Data Access Layer (DAL)

The DAL (`src/server/dal/`) is the **only** place that reads or writes the
database. It centralizes authentication, authorization, and query logic.

## Why

- One choke point for "who is allowed to see/do this".
- Keeps Server Actions and Server Components thin.
- Prevents accidental data exposure to the client.

## Pattern

```ts
import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { users } from "@/server/db/schema";
import { getCurrentUser } from "@/server/auth/current-user";

export async function getUserById(userId: string) {
  const currentUser = await getCurrentUser();
  if (!currentUser) throw new Error("Unauthorized");

  const result = await db
    .select()
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);
  return result[0] ?? null;
}
```

## Rules

- Authenticate (and authorize) at the top of every DAL function.
- Scope queries by user / organization.
- Never return sensitive rows directly to the client — map to safe DTOs.
- Mark every DAL module `server-only`.
