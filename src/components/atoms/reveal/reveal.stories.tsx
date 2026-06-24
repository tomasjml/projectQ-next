import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Reveal } from "./reveal";

const meta = {
  title: "Atoms/Reveal",
  component: Reveal,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Scroll-reveal wrapper. Holds its child below/scaled until it enters the viewport, then settles it with the house easing. CSS-driven, so it stays cheap to mount repeatedly down a page. Honors reduced motion via the global reset.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["up", "scale"],
      description: "Motion the element settles from.",
    },
    threshold: { control: "number" },
    delay: { control: "number" },
  },
  args: { variant: "up" },
} satisfies Meta<typeof Reveal>;

export default meta;
type Story = StoryObj<typeof meta>;

const demoBox = (
  <div
    style={{
      width: 260,
      padding: 24,
      background: "var(--off)",
      border: "1.5px solid var(--black)",
      fontFamily: "var(--font-dm-mono), monospace",
      fontSize: 13,
    }}
  >
    Revealed content
  </div>
);

export const Up: Story = { args: { children: demoBox } };
export const Scale: Story = { args: { variant: "scale", children: demoBox } };
export const Delayed: Story = {
  args: { delay: 0.3, children: demoBox },
  parameters: {
    docs: { description: { story: "Staggers the transition by 0.3s." } },
  },
};

export const Stagger: Story = {
  parameters: {
    docs: {
      description: { story: "Several items staggered in a column." },
    },
  },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {[0, 0.1, 0.2].map((delay) => (
        <Reveal key={delay} delay={delay}>
          {demoBox}
        </Reveal>
      ))}
    </div>
  ),
};
