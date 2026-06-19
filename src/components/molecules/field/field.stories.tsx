import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Field } from "./field";

const meta = {
  title: "Molecules/Field",
  component: Field,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A labelled form field composing the Label and Input atoms. Wires `htmlFor`, `aria-describedby` and `aria-invalid` automatically, and shows either helper text or an error message.",
      },
    },
  },
  argTypes: {
    required: { control: "boolean" },
    error: { control: "text" },
    description: { control: "text" },
    tone: { control: "inline-radio", options: ["default", "brand"] },
  },
  args: {
    label: "Email address",
    placeholder: "ex: owner@yourbiz.com",
    type: "email",
  },
  decorators: [
    (Story) => (
      <div style={{ width: 300 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithDescription: Story = {
  args: { description: "We'll only use this to send your queue link." },
};
export const Required: Story = { args: { required: true } };
export const WithError: Story = {
  args: { error: "Enter a valid email address." },
  parameters: {
    docs: { description: { story: "Invalid state tints the field orange." } },
  },
};
