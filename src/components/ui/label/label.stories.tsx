import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Input } from "../input";
import { Label } from "./label";

const meta = {
  title: "UI/Label",
  component: Label,
  parameters: { layout: "centered" },
  args: { children: "Email" },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithInput: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        width: "18rem",
        flexDirection: "column",
        gap: "0.5rem",
      }}
    >
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  ),
};
