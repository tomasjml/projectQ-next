import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Input } from "./input";

const meta = {
  title: "UI/Input",
  component: Input,
  parameters: { layout: "centered" },
  args: { placeholder: "you@example.com" },
  render: (args) => (
    <div style={{ width: "18rem" }}>
      <Input {...args} />
    </div>
  ),
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Email: Story = { args: { type: "email" } };
export const Password: Story = {
  args: { type: "password", placeholder: "••••••••" },
};
export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Disabled" },
};
