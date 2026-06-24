<!-- BEGIN:nextjs-agent-rules -->

# Next.js: ALWAYS read docs before coding

Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`. Your training data is outdated. The installed Next.js docs are the source of truth for this repository.

<!-- END:nextjs-agent-rules -->

# Project rules

## Architecture

Use the App Router.

Prefer Server Components by default.

Use Client Components only for browser APIs, event handlers, stateful UI, or interactive components.

Keep Server Actions thin.

Put database logic in `src/server/dal`.

Use `server-only` for server modules.

## Security

Never expose secrets to the client.

Never import server modules into Client Components.

Validate all Server Action inputs.

Authenticate and authorize inside every mutation.

## Styling

Use CSS Modules (`*.module.css`) co-located with each component, plus the global design tokens in `src/styles/globals.css`.

Components follow Atomic Design and live one-per-folder (component, `*.module.css`, stories, `index.ts` barrel):

- Atoms — smallest primitives — in `src/components/atoms/<name>/`.
- Molecules — small compositions of atoms (forms, cards, accordions) — in `src/components/molecules/<name>/`.

Both layers expose a barrel (`atoms/index.ts`, `molecules/index.ts`). Style with CSS Modules and the brand tokens in `globals.css`: `--paper/--ink/--orange/--purple/--lime/--blue/--white`, the `--color-*` semantic aliases, the `--space-*` spacing scale, `--clip-*`, `--fold-flap`/`--fold-shade`, `--shadow-hard*`, `--border-weight`, and `--ease`. Reference tokens via `var(--…)`; never hard-code hex/oklch or raw spacing values in components.

The clipped top-right corner carries a **fold** so the cut reads as a folded ticket-stub flap (dog-ear). It's a flat shade triangle filling the kept half of the corner — the all-browser `clip-path` approach (the `corner-shape: bevel` route is cleaner but Chrome-only). Paint it as a corner background tile sized to the surface's clip: `background-image: var(--fold-flap); background: top right / var(--clip-md) var(--clip-md) no-repeat;`. The `clip-path` trims the tile so the flap sits flush in the cut. Override `--fold-shade` on dark/inverted fills (e.g. `rgba(242, 240, 234, 0.16)`) so the flap stays visible; the flap inherits a surface's background-color, so set fills with `background-color` (not the `background` shorthand, which wipes the flap image).

The visual language is the neo-brutalist **Qeep** system (see `docs/QeepDesignSystemFinal.html` and `docs/design-system/atomic-components.md`): flat surfaces, a single 1.5px ink stroke, clipped top-right corners (`clip-path`), offset hard shadows (no blur), and one house easing curve.

`src/components/ui/` is **deprecated** — its files re-export the matching atoms for backward compatibility and the folder can be removed (`git rm -r src/components/ui`).

Style via CSS Modules; avoid inline styles except trivial one-offs.

## Testing

Use Vitest for unit tests.

Use Playwright for critical user flows.

## Docker

Production builds must use the standalone Next.js output.

Do not add secrets to Docker images.

## Where things live

- Architecture decisions: `docs/decisions/`.
- Best practices per technology: `docs/best-practices/`.
- Operational runbooks: `docs/runbooks/`.
- Read the relevant best-practices doc before changing a stack pattern.
