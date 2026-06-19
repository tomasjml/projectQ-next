import type { Meta } from "@storybook/nextjs-vite";

import { Input } from "@/components/atoms/input";

/** @deprecated Use `Atoms/Input`. This entry is hidden and kept for compat. */
const meta = {
  title: "Deprecated/ui/Input",
  component: Input,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof Input>;

export default meta;
