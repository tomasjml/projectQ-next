import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { EmailCapture } from "./email-capture";

const meta = {
  title: "Molecules/EmailCapture",
  component: EmailCapture,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The Qeep email-capture block — a solid purple field with white mono text and a welded black submit that flips orange on hover. Input and button share one clipped corner. `onSubmitEmail` fires with the trimmed value.",
      },
    },
  },
  argTypes: {
    onSubmitEmail: { action: "submitEmail" },
    placeholder: { control: "text" },
  },
} satisfies Meta<typeof EmailCapture>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Prefilled: Story = { args: { defaultValue: "owner@yourbiz.com" } };
export const CustomButton: Story = {
  args: { buttonLabel: "Join →", submitLabel: "Join the waitlist" },
};
