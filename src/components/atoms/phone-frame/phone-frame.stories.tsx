import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { PhoneFrame } from "./phone-frame";

const meta = {
  title: "Atoms/PhoneFrame",
  component: PhoneFrame,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The device shell re-used wherever the product is shown on a phone (builder, QR scene, brand showcase). One frame, swappable screen content. `round` gives rounded device chrome for showcase phones; `clip` gives the Qeep ticket-cut corner for inline panels. Decorative (aria-hidden).",
      },
    },
  },
  argTypes: {
    shape: {
      control: "inline-radio",
      options: ["round", "clip"],
    },
  },
  args: { shape: "round" },
} satisfies Meta<typeof PhoneFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

const screen = (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: "100%",
      background: "var(--purple)",
      color: "#fff",
      fontFamily: "var(--font-dm-mono), monospace",
      fontSize: 13,
    }}
  >
    Nº 047
  </div>
);

export const Round: Story = { args: { children: screen } };
export const Clip: Story = { args: { shape: "clip", children: screen } };
