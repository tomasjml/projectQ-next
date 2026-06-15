# Styling Best Practices

## Purpose

Styling is **pure CSS** — CSS Modules co-located with components, built on global
design tokens. No Tailwind or other utility-class framework.

## Project conventions

- Global design tokens (colors, radii) live in `src/styles/globals.css` as CSS
  custom properties (`--color-*`, `--radius-*`), imported once in the root layout.
- Each multi-file component lives in its own folder
  (`src/components/ui/<name>/`) holding the component, its `*.module.css`, its
  stories, and an `index.ts` barrel. Reference tokens via `var(--color-...)`;
  never hardcode hex/oklch values in components.
- Keep both structure (layout, sizing) and visual look in the component's CSS
  Module. Compose class names with `cn()` (`@/lib/utils`, a thin `clsx` wrapper).
- Light/dark theming is driven by the `.dark` class overriding the same tokens.

## Do not

- Do not reintroduce Tailwind or utility-class frameworks.
- Do not hardcode colors — use the token variables.
- Do not use inline `style` except for trivial, one-off values.
- Do not duplicate token definitions outside `globals.css`.

## Review checklist

- Are tokens used instead of hardcoded values?
- Is the styling in a co-located `*.module.css`?
- Does it work in both light and dark (`.dark`)?

## References

- [MDN: CSS Modules in Next.js](https://nextjs.org/docs/app/getting-started/css)
- `src/styles/globals.css`, `src/components/ui/*.module.css`
