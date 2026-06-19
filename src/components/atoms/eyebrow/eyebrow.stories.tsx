import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Eyebrow } from "./eyebrow";

const meta = {
  title: "Atoms/Eyebrow",
  component: Eyebrow,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Mono kicker that names a section. Loose positive tracking gives it a machine-readout feel. The `//` prefix is a deliberate code-comment motif — add it in your text. Color shifts by context (orange on light, lime on dark posters).",
      },
    },
  },
  argTypes: {
    color: {
      control: "inline-radio",
      options: ["orange", "lime", "purple", "blue", "gray"],
    },
  },
  args: { children: "// what's inside", color: "orange" },
} satisfies Meta<typeof Eyebrow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Lime: Story = {
  args: { color: "lime", children: "↓ Scan. Engage. Stay. ↓" },
};
export const Purple: Story = {
  args: { color: "purple", children: "// brand" },
};
export const Gray: Story = { args: { color: "gray", children: "// caption" } };
