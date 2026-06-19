import type { Meta } from "@storybook/nextjs-vite";

import { Badge } from "@/components/atoms/badge";

/** @deprecated Use `Atoms/Badge`. This entry is hidden and kept for compat. */
const meta = {
  title: "Deprecated/ui/Badge",
  component: Badge,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof Badge>;

export default meta;
