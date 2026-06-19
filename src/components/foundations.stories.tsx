import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

/**
 * Foundations — the Qeep design tokens rendered live from globals.css. Use this
 * page as the reference for color, type, corners, shadow and motion.
 */
const meta = {
  title: "Foundations/Design Tokens",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The brand tokens that every atom and molecule reads from. Defined once in `src/styles/globals.css`; components reference them via `var(--…)` and never hard-code values.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const wrap: CSSProperties = {
  padding: 32,
  fontFamily: "var(--font-space-grotesk), sans-serif",
  color: "var(--ink)",
  background: "var(--paper)",
};

function Swatch({ name, token }: { name: string; token: string }) {
  return (
    <div style={{ width: 150 }}>
      <div
        style={{
          height: 72,
          background: `var(${token})`,
          border: "1.5px solid var(--black)",
        }}
      />
      <div
        style={{
          fontFamily: "var(--font-dm-mono), monospace",
          fontSize: 11,
          marginTop: 6,
        }}
      >
        {name}
        <br />
        <span style={{ color: "var(--gray)" }}>{token}</span>
      </div>
    </div>
  );
}

export const Color: Story = {
  render: () => (
    <div style={wrap}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <Swatch name="Paper" token="--paper" />
        <Swatch name="Off stock" token="--off" />
        <Swatch name="Ink / black" token="--black" />
        <Swatch name="Vermilion" token="--orange" />
        <Swatch name="Electric purple" token="--purple" />
        <Swatch name="Acid lime" token="--lime" />
        <Swatch name="Signal blue" token="--blue" />
        <Swatch name="Gray" token="--gray" />
      </div>
    </div>
  ),
};

export const Typography: Story = {
  render: () => (
    <div style={wrap}>
      <div
        style={{
          fontSize: "clamp(48px,7vw,104px)",
          fontWeight: 700,
          letterSpacing: -3,
          lineHeight: 0.92,
          textTransform: "uppercase",
        }}
      >
        Stop losing
      </div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: -0.5,
          textTransform: "uppercase",
          marginTop: 24,
        }}
      >
        Card title H3
      </div>
      <p
        style={{ fontSize: 16, lineHeight: 1.65, maxWidth: 420, marginTop: 12 }}
      >
        Body — customers scan a code, take their place in line, and stay engaged
        while they wait instead of walking away.
      </p>
      <div
        style={{
          fontFamily: "var(--font-dm-mono), monospace",
          fontSize: 12,
          fontWeight: 500,
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: "var(--orange)",
          marginTop: 16,
        }}
      >
        ↓ Mono eyebrow · scan. engage. stay. ↓
      </div>
    </div>
  ),
};

export const Corners: Story = {
  render: () => (
    <div style={{ ...wrap, display: "flex", gap: 16, flexWrap: "wrap" }}>
      {[
        ["--clip-sm", "pills"],
        ["--clip-md", "buttons"],
        ["--clip-lg", "inputs / cards"],
        ["--clip-xl", "feature cards"],
        ["--clip-2xl", "large shells"],
      ].map(([token, use]) => (
        <div
          key={token}
          style={{
            background: "var(--lime)",
            border: "1.5px solid var(--black)",
            padding: "20px 24px",
            fontFamily: "var(--font-dm-mono), monospace",
            fontSize: 11,
            clipPath: `polygon(0 0, calc(100% - var(${token})) 0, 100% var(${token}), 100% 100%, 0 100%)`,
          }}
        >
          {token}
          <br />
          {use}
        </div>
      ))}
    </div>
  ),
};

export const ShadowAndMotion: Story = {
  render: () => (
    <div style={{ ...wrap, display: "flex", gap: 28, alignItems: "center" }}>
      <div
        style={{
          background: "var(--orange)",
          color: "#fff",
          padding: "20px 26px",
          fontWeight: 700,
          boxShadow: "var(--shadow-hard)",
        }}
      >
        --shadow-hard
      </div>
      <div
        style={{
          background: "var(--black)",
          color: "var(--lime)",
          padding: "20px 26px",
          fontWeight: 700,
          boxShadow: "var(--shadow-hard-lg)",
        }}
      >
        --shadow-hard-lg
      </div>
      <code style={{ fontSize: 12 }}>--ease: cubic-bezier(.2,.8,.2,1)</code>
    </div>
  ),
};
