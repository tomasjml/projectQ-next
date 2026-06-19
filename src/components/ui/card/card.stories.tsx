import type { Meta } from "@storybook/nextjs-vite";

import { Card } from "@/components/atoms/card";

/** @deprecated Use `Atoms/Card`. This entry is hidden and kept for compat. */
const meta = {
  title: "Deprecated/ui/Card",
  component: Card,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof Card>;

export default meta;
