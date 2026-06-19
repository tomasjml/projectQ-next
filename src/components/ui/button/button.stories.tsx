import type { Meta } from "@storybook/nextjs-vite";

import { Button } from "@/components/atoms/button";

/** @deprecated Use `Atoms/Button`. This entry is hidden and kept for compat. */
const meta = {
  title: "Deprecated/ui/Button",
  component: Button,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof Button>;

export default meta;
