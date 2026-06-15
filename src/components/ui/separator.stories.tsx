import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Separator } from "./separator";

const meta = {
  title: "UI/Separator",
  component: Separator,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: () => (
    <div style={{ width: "16rem" }}>
      <p style={{ fontSize: "0.875rem" }}>Above the line</p>
      <Separator style={{ margin: "0.75rem 0" }} />
      <p style={{ fontSize: "0.875rem" }}>Below the line</p>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        height: "2.5rem",
        alignItems: "center",
        gap: "0.75rem",
      }}
    >
      <span style={{ fontSize: "0.875rem" }}>Left</span>
      <Separator orientation="vertical" />
      <span style={{ fontSize: "0.875rem" }}>Right</span>
    </div>
  ),
};
