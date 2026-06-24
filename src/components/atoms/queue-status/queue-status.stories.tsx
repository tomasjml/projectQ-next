import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { QueueStatus } from "./queue-status";

const meta = {
  title: "Atoms/QueueStatus",
  component: QueueStatus,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          'The queue-number motif factored into one primitive (label / number / wait / optional progress). Re-used across every phone screen and live demo so the "position in line" narrative stays visually consistent. Colors inherit from the surrounding theme.',
      },
    },
  },
  argTypes: {
    progress: {
      control: { type: "range", min: 0, max: 100 },
      description: "Renders a fill bar when provided.",
    },
  },
  args: {
    label: "Your position",
    number: "4",
    wait: "~8 min wait",
    progress: 60,
  },
  decorators: [
    (Story) => (
      <div style={{ width: 220 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof QueueStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoProgress: Story = { args: { progress: undefined } };
export const NoWait: Story = { args: { wait: undefined, progress: undefined } };
export const YoureUp: Story = {
  args: {
    label: "Status",
    number: "You're up!",
    wait: undefined,
    progress: 100,
  },
};
