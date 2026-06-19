import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Faq } from "./faq";

const items = [
  {
    question: "Do customers need an app?",
    answer:
      "No. They scan a QR code and land in their browser — no app store, no account.",
  },
  {
    question: "How much setup do I do?",
    answer:
      "None. Qeep builds and maintains everything; you hang the printed QR sign.",
  },
  {
    question: "Is there a contract?",
    answer: "No contracts — month-to-month, cancel anytime.",
  },
];

const meta = {
  title: "Molecules/Faq",
  component: Faq,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          'Single-open accordion built from hairline-ruled rows. Opening an item indents and tints it; the mono "+" rotates into an "×". Pass `defaultOpenIndex` to open one on mount.',
      },
    },
  },
  args: { items },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 560 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Faq>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const FirstOpen: Story = { args: { defaultOpenIndex: 0 } };
