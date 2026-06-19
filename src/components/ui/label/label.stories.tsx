import type { Meta } from "@storybook/nextjs-vite";

import { Label } from "@/components/atoms/label";

/** @deprecated Use `Atoms/Label`. This entry is hidden and kept for compat. */
const meta = {
  title: "Deprecated/ui/Label",
  component: Label,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof Label>;

export default meta;
