import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Panel } from "./panel";

const meta = {
  title: "Organisms/Panel",
  component: Panel,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Zig-zag marketing panel: a two-column text/visual split. `tone` and `flip` are props — not inline overrides — so the dark poster and the mirrored layout come from the design system instead of per-instance styles.",
      },
    },
  },
  argTypes: {
    tone: { control: "inline-radio", options: ["light", "dark"] },
    flip: { control: "boolean" },
    grid: { control: "boolean" },
  },
} satisfies Meta<typeof Panel>;

export default meta;
type Story = StoryObj<typeof meta>;

const text = (
  <div>
    <p
      style={{
        fontFamily: "var(--font-dm-mono), monospace",
        fontSize: 12,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        color: "var(--orange)",
        marginBottom: 12,
      }}
    >
      // live queue
    </p>
    <h2
      style={{
        fontSize: 36,
        fontWeight: 700,
        letterSpacing: -1,
        textTransform: "uppercase",
        margin: 0,
      }}
    >
      Skip the wait, keep the customer
    </h2>
    <p style={{ fontSize: 16, lineHeight: 1.6, maxWidth: 380, marginTop: 16 }}>
      Customers scan a code, take their place in line, and stay engaged while
      they wait instead of walking away.
    </p>
  </div>
);

const visual = (
  <div
    style={{
      height: 280,
      background: "var(--purple)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      fontFamily: "var(--font-dm-mono), monospace",
    }}
  >
    visual slot
  </div>
);

export const Light: Story = { args: { text, visual } };
export const Flipped: Story = { args: { text, visual, flip: true } };
export const Dark: Story = { args: { text, visual, tone: "dark" } };
export const WithGrid: Story = {
  args: { text, visual, grid: true },
  parameters: {
    docs: { description: { story: "Adds the graph-paper grid backdrop." } },
  },
};
