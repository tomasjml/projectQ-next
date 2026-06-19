import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Separator } from "./separator";

const meta = {
  title: "Atoms/Separator",
  component: Separator,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The single consistent 1.5px ink rule. Use the Tear atom instead when you want a perforated ticket divider between sections.",
      },
    },
  },
  argTypes: {
    orientation: {
      control: "inline-radio",
      options: ["horizontal", "vertical"],
    },
  },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: () => (
    <div style={{ width: 280 }}>
      <p style={{ marginBottom: 12 }}>Queue settings</p>
      <Separator />
      <p style={{ marginTop: 12 }}>Loyalty settings</p>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, height: 24 }}>
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Pricing</span>
      <Separator orientation="vertical" />
      <span>Arcade</span>
    </div>
  ),
};
