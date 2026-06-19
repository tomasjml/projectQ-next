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

- Palette: `--paper` `--off` `--black` `--ink` `--gray`, accents `--orange`
  (primary/urgency), `--purple` (brand/interactive), `--lime` (success/spotlight),
  `--blue` (tertiary). Semantic `--color-*` aliases are remapped onto these.
- Structure: `--border-weight: 1.5px`; clip sizes `--clip-sm|md|lg|xl|2xl`
  (8/12/14/16/20px); hard shadows `--shadow-hard`, `--shadow-hard-sm/lg`,
  `--shadow-hard-purple`. `--radius-*` are `0`.
- Motion: `--ease: cubic-bezier(.2,.8,.2,1)` (the house curve), plus
  `--dur-instant|standard|reveal`.
- Type: Space Grotesk (display/body) + DM Mono (utility), wired in
  `src/app/layout.tsx` as `--font-space-grotesk` / `--font-dm-mono`.

Browse them live in Storybook under **Foundations / Design Tokens**.

## Atoms — `src/components/atoms/`

| Atom        | Key props                                                                                                              | Notes                                                          |
| ----------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `Button`    | `variant` (default/secondary/accent/destructive/outline/ghost/link), `size` (default/sm/lg/icon), `tactile`, `asChild` | Color flip on hover; `tactile` adds the hard-press shadow.     |
| `Input`     | `tone` (default/brand), native input props                                                                             | `brand` is the solid purple block; invalid state tints orange. |
| `Label`     | label props                                                                                                            | Bold grotesk form label.                                       |
| `Badge`     | `variant` (default/secondary/destructive/outline/accent/purple/blue)                                                   | Clipped mono tag.                                              |
| `Separator` | `orientation`                                                                                                          | The 1.5px ink rule.                                            |
| `Card`      | `interactive`, plus `CardHeader/Title/Description/Content/Footer`                                                      | Clipped shell; `interactive` lifts on hover.                   |
| `Eyebrow`   | `color` (orange/lime/purple/blue/gray)                                                                                 | Mono kicker; use the `//` prefix in text.                      |
| `Highlight` | `variant` (orange/purple/lime)                                                                                         | Inline clipped emphasis for one headline word.                 |
| `Toggle`    | `checked`/`defaultChecked`, `onCheckedChange`, `disabled`                                                              | Hard-edged switch, `role="switch"`.                            |
| `Tear`      | `tone` (dark/paper)                                                                                                    | Perforated ticket-tear divider (decorative).                   |
| `Pill`      | `label`, `value`, `highlight`                                                                                          | Queue status pill (In line / Now serving).                     |

## Molecules — `src/components/molecules/`

| Molecule       | Composes                 | Notes                                                                  |
| -------------- | ------------------------ | ---------------------------------------------------------------------- |
| `Field`        | Label + Input            | Labelled field with helper/error text and ARIA wiring.                 |
| `EmailCapture` | input + welded submit    | Purple capture block; `onSubmitEmail(email)`.                          |
| `Faq`          | rows                     | Single-open accordion; `items`, `defaultOpenIndex`.                    |
| `PricingCard`  | Eyebrow + Badge + Button | Lifts onto a hard shadow; `featured` inverts to black + purple shadow. |
| `Ticket`       | —                        | Paper number artifact with perforations + barcode (decorative).        |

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
