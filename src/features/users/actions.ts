"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";

import { getCurrentUser } from "@/server/auth/current-user";

const updateProfileSchema = z.object({
  name: z.string().min(1).max(100),
});

export async function updateProfileAction(input: unknown) {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const parsed = updateProfileSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false,
      error: "Invalid input",
    };
  }

  // Call a DAL mutation here, e.g. updateUserName(user.id, parsed.data.name).

  revalidatePath("/settings/profile");

  return {
    ok: true,
  };
}
