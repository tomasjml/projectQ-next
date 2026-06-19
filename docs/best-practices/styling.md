# Styling Best Practices

## Purpose

Styling is **CSS Modules** co-located with components, built on global design
tokens.

## Project conventions

- Global design tokens live in `src/styles/globals.css` as CSS custom
  properties, imported once in the root layout. The brand tokens are the source
  of truth (`--paper`, `--ink`, `--orange`, `--purple`, `--lime`, `--blue`,
  `--clip-*`, `--shadow-hard*`, `--border-weight`, `--ease`); the shadcn-style
  `--color-*` semantic aliases are remapped onto them so primitives inherit the
  brand. `--radius-*` are `0` — structural corners come from `clip-path`.
- Components follow Atomic Design, one per folder, each holding the component,
  its `*.module.css`, its stories, and an `index.ts` barrel:
  - Atoms in `src/components/atoms/<name>/`.
  - Molecules in `src/components/molecules/<name>/`.
    Reference tokens via `var(--...)`; never hardcode hex/oklch values.
- Keep both structure (layout, sizing) and visual look in the component's CSS
  Module. Compose class names with `cn()` (`@/lib/utils`, a thin `clsx` wrapper).
- Light/dark theming is driven by the `.dark` class overriding the same tokens.
- `src/components/ui/` is deprecated (re-exports the atoms); prefer
  `@/components/atoms/*` and `@/components/molecules/*`.

## Do not

- Do not hardcode colors — use the token variables.
- Do not use inline `style` except for trivial, one-off values.
- Do not duplicate token definitions outside `globals.css`.

## Review checklist

- Are tokens used instead of hardcoded values?
- Is the styling in a co-located `*.module.css`?
- Does it work in both light and dark (`.dark`)?

## References

- [MDN: CSS Modules in Next.js](https://nextjs.org/docs/app/getting-started/css)
- `src/styles/globals.css`, `src/components/atoms/*`, `src/components/molecules/*`
- `docs/design-system/atomic-components.md` — the Qeep component catalog
- `docs/QeepDesignSystemFinal.html` — the full design system reference
