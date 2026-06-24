import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { DisplayHeading } from "./display-heading";

const meta = {
  title: "Atoms/DisplayHeading",
  component: DisplayHeading,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          'The big uppercase section title shared by every section. One clamped, tight-tracked grotesk display; wrap a focal word in `<Highlight>`. Use `<br />` to control the line mask. `tone="light"` is for dark posters.',
      },
    },
  },
  argTypes: {
    as: {
      control: "select",
      options: ["h1", "h2", "h3", "div"],
    },
    size: {
      control: "select",
      options: ["hero", "cost", "panel", "brand", "section", "cta"],
    },
    tone: {
      control: "inline-radio",
      options: ["ink", "light"],
    },
  },
  args: {
    children: "Skip the wait, keep the customer",
    size: "section",
    tone: "ink",
  },
} satisfies Meta<typeof DisplayHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Hero: Story = { args: { size: "hero", as: "h1" } };
export const Cta: Story = {
  args: { size: "cta", children: "Reserve my spot" },
};
export const Light: Story = {
  args: { tone: "light" },
  parameters: {
    docs: { description: { story: "Paper-colored text for dark posters." } },
  },
  render: (args) => (
    <div style={{ background: "var(--black)", padding: 32 }}>
      <DisplayHeading {...args} />
    </div>
  ),
};
