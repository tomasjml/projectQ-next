import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Input } from "./input";

const meta = {
  title: "Atoms/Input",
  component: Input,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          'Hard-edged text field with an ink stroke, clipped corner and mono text. Focus paints a lime inset rule. Use `tone="brand"` for the solid purple block from the Qeep forms spec.',
      },
    },
  },
  argTypes: {
    tone: {
      control: "inline-radio",
      options: ["default", "brand"],
      description: "Surface treatment.",
    },
    type: { control: "text" },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    placeholder: "ex: owner@yourbiz.com",
    type: "email",
    tone: "default",
  },
  decorators: [
    (Story) => (
      <div style={{ width: 280 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Brand: Story = {
  args: { tone: "brand" },
  parameters: {
    docs: {
      description: { story: "Solid purple block with white mono text." },
    },
  },
};
export const Filled: Story = { args: { defaultValue: "owner@yourbiz.com" } };
export const Disabled: Story = { args: { disabled: true } };
export const Password: Story = {
  args: { type: "password", placeholder: "••••••••" },
};
