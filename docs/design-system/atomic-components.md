# Qeep Atomic Components

This is the component catalog for the **Qeep** design system — a neo-brutalist,
editorial language: flat surfaces, a single 1.5px ink stroke, clipped top-right
corners, offset hard shadows (no blur), and one house easing curve. The full
reference lives in [`docs/QeepDesignSystemFinal.html`](../QeepDesignSystemFinal.html).

Components follow Atomic Design. Atoms are the smallest primitives; molecules
compose atoms. Each lives one-per-folder with its component, co-located
`*.module.css`, Storybook stories, and an `index.ts` barrel.

## Foundations (tokens)

All tokens live in `src/styles/globals.css` and are the source of truth.
Components reference them via `var(--…)` and never hard-code values.

- Palette: `--paper` `--off` `--black` `--ink` `--gray` `--white`, accents `--orange`
  (primary/urgency), `--purple` (brand/interactive), `--lime` (success/spotlight),
  `--blue` (tertiary). Semantic `--color-*` aliases are remapped onto these.
- Spacing: `--space-0-5 … --space-16` (2px-grid; names track Tailwind's rem
  steps). Use these for padding / gap / margin — never hand-typed rem literals.
- Structure: `--border-weight: 1.5px`; clip sizes `--clip-sm|md|lg|xl|2xl`
  (8/12/14/16/20px); hard shadows `--shadow-hard`, `--shadow-hard-sm/lg`,
  `--shadow-hard-purple`. `--radius-*` are `0`.
- Fold: `--fold-flap` shades the kept half of the clipped corner so the cut
  reads as a folded ticket-stub flap (a flat dog-ear, no blur). It's the
  all-browser `clip-path` approach — the `corner-shape: bevel` route is cleaner
  but Chrome-only. Paint it as a corner background tile sized to the surface's
  clip — `background-image: var(--fold-flap); background: top right /
var(--clip-md) var(--clip-md) no-repeat;` — and `clip-path` trims it flush to
  the cut. The background-tile technique (not a `::after`) is used so it works
  on `<input>` too. Override `--fold-shade` on dark/inverted fills so the flap
  stays visible.
- Motion: `--ease: cubic-bezier(.2,.8,.2,1)` (the house curve), plus
  `--dur-instant|standard|reveal`.
- Type: Space Grotesk (display/body) + DM Mono (utility), wired in
  `src/app/layout.tsx` as `--font-space-grotesk` / `--font-dm-mono`.

Browse them live in Storybook under **Foundations / Design Tokens**.

## Atoms — `src/components/atoms/`

| Atom                                            | Key props                                                                                                              | Notes                                                                    |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `Button`                                        | `variant` (default/secondary/accent/destructive/outline/ghost/link), `size` (default/sm/lg/icon), `tactile`, `asChild` | Color flip on hover; `tactile` adds the hard-press shadow.               |
| `Input`                                         | `tone` (default/brand), native input props                                                                             | `brand` is the solid purple block; invalid state tints orange.           |
| `Label`                                         | label props                                                                                                            | Bold grotesk form label.                                                 |
| `Badge`                                         | `variant` (default/secondary/destructive/outline/accent/purple/blue)                                                   | Clipped mono tag.                                                        |
| `Separator`                                     | `orientation`                                                                                                          | The 1.5px ink rule.                                                      |
| `Card`                                          | `interactive`, plus `CardHeader/Title/Description/Content/Footer`                                                      | Clipped shell; `interactive` lifts on hover.                             |
| `Eyebrow`                                       | `color` (orange/lime/purple/blue/gray)                                                                                 | Mono kicker; use the `//` prefix in text.                                |
| `Highlight`                                     | `variant` (orange/purple/lime)                                                                                         | Inline clipped emphasis for one headline word.                           |
| `Toggle`                                        | `checked`/`defaultChecked`, `onCheckedChange`, `disabled`                                                              | Hard-edged switch, `role="switch"`.                                      |
| `Tear`                                          | `tone` (dark/paper)                                                                                                    | Perforated ticket-tear divider (decorative).                             |
| `Pill`                                          | `label`, `value`, `highlight`                                                                                          | Queue status pill (In line / Now serving).                               |
| `Logo`                                          | `title`, SVG props                                                                                                     | Wordmark; `currentColor` glyph + accent square. Used in header + footer. |
| `DisplayHeading`                                | `as`, `size` (hero/cost/panel/brand/section/cta), `tone` (ink/light)                                                   | The shared uppercase section title; wrap a focal word in `Highlight`.    |
| `Highlight`                                     | `variant` (orange/purple/lime)                                                                                         | (see above) inline clipped headline emphasis.                            |
| `FlipWord` ⓒ                                    | `front`, `back`, `interval`                                                                                            | WAIT⇄STAY block; flips on hover/focus/click/Enter/Space + idle loop.     |
| `CycleWord` ⓒ                                   | `words`, `index` (controlled), `interval`                                                                              | Inline word swapper with cross-fade; reserves width.                     |
| `Marquee`                                       | `items`, `speed`, `bullets`                                                                                            | Black announcement ticker; CSS-only, pauses on hover.                    |
| `CountUp` ⓒ                                     | `to`, `prefix`, `suffix`, `duration`                                                                                   | Counts up on scroll into view; snaps under reduced motion.               |
| `StatCard` is a molecule (below). `QueueStatus` | `label`, `number`, `wait`, `progress`                                                                                  | Queue-number primitive (label/number/wait/bar); inherits theme colors.   |
| `PhoneFrame`                                    | `shape` (clip/round), `screenClassName`                                                                                | Device shell that slots screen content; used by the phone mockups.       |
| `ScrollProgress` ⓒ                              | —                                                                                                                      | Fixed top bar driven by scroll position (ref-updated, no re-render).     |
| `Reveal` ⓒ                                      | `variant` (up/scale), `threshold`, `delay`                                                                             | Scroll-reveal wrapper using `useReveal`.                                 |

ⓒ = client component (`"use client"`).

## Molecules — `src/components/molecules/`

| Molecule         | Composes                 | Notes                                                                                                    |
| ---------------- | ------------------------ | -------------------------------------------------------------------------------------------------------- |
| `Field`          | Label + Input            | Labelled field with helper/error text and ARIA wiring.                                                   |
| `EmailCapture` ⓒ | input + welded submit    | `layout` (inline/stacked), `tone` (brand/ghost), `note`, `successMessage`, `onSubmitEmail`.              |
| `Faq` ⓒ          | rows                     | Single-open accordion; `items`, `defaultOpenIndex`.                                                      |
| `PricingCard`    | Eyebrow + Badge + Button | `setup` line, `features` (string or `{text, included}`); `featured` inverts to black + purple shadow.    |
| `Ticket`         | —                        | Paper number artifact with perforations + barcode (decorative).                                          |
| `FeatureCard`    | —                        | Bento tile: `tone`, `span` (1/2/3/6), `row`, `index` watermark, demo slot. Distinct anatomy from `Card`. |
| `StatCard`       | CountUp                  | Mega stat for the dark poster: `index`, `accent`, lime hover wipe.                                       |
| `Tabs` ⓒ         | —                        | Accessible `role="tablist"` with roving arrow-key focus; controlled `value`/`onValueChange`.             |

## Organisms — `src/components/organisms/`

Cross-page shells. Page-specific marketing sections live beside the route in
`src/app/(marketing)/_sections/` instead (see ADR 0006).

| Organism       | Notes                                                                             |
| -------------- | --------------------------------------------------------------------------------- |
| `SiteHeader` ⓒ | Fixed nav: `Logo`, links, the scroll-driven "in line" ticket, CTA, burger menu.   |
| `SiteFooter`   | Dark footer with the wordmark, optional link, and a mono note.                    |
| `Panel`        | Zig-zag text/visual split; `tone` (light/dark) + `flip` are props, not overrides. |

## Hooks — `src/hooks/`

- `usePrefersReducedMotion()` — live reduced-motion flag for JS-driven motion.
- `useReveal({ threshold, once })` — IntersectionObserver visibility flag backing `Reveal`.

## Usage

```tsx
import { Button, Eyebrow, Highlight } from "@/components/atoms";
import { Field, PricingCard } from "@/components/molecules";
```

Individual imports (`@/components/atoms/button`) also work. The legacy
`@/components/ui/*` paths are deprecated re-exports — see
`src/components/ui/DEPRECATED.md`.

## Accessibility floor

The brutalist look never costs usability: 2.5px purple `:focus-visible` ring at
3px offset; `aria-label` on icon-only buttons; `aria-hidden` on decorative
tickets/tears; `role="switch"` + `aria-checked` on toggles; `aria-expanded` /
`aria-controls` on the FAQ; lime is only used on black or as a fill behind black
text; and all motion collapses under `prefers-reduced-motion`.
