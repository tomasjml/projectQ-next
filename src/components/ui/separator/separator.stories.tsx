import type { Meta } from "@storybook/nextjs-vite";

import { Separator } from "@/components/atoms/separator";

/** @deprecated Use `Atoms/Separator`. This entry is hidden and kept for compat. */
const meta = {
  title: "Deprecated/ui/Separator",
  component: Separator,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof Separator>;

export default meta;
