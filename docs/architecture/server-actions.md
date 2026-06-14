# Server Actions

Server Actions live with their feature in `src/features/<domain>/actions.ts` and
stay **thin**: validate, authorize, delegate, revalidate.

## Pattern

```ts
"use server";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/server/auth/current-user";

const schema = z.object({ name: z.string().min(1).max(100) });

export async function updateProfileAction(input: unknown) {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthorized");

  const parsed = schema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid input" };

  // delegate the real work to the DAL
  revalidatePath("/settings/profile");
  return { ok: true };
}
```

## Rules

1. Server Actions should be thin.
2. Validate all inputs with Zod.
3. Authenticate and authorize inside the action — never rely on the caller.
4. Move real DB logic to the DAL.
5. Revalidate only the paths or tags that changed.
6. Never return sensitive database rows directly to the client.
