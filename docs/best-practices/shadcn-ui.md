# shadcn/ui Best Practices

## Purpose

shadcn/ui provides accessible, composable UI primitives you own (copied into the
repo), built on Radix UI. Config lives in `components.json`.

## Use it for

- UI primitives.
- Forms.
- Dialogs.
- Dropdowns.
- Sheets.
- Cards.
- Buttons.
- Layout building blocks.

## Project conventions

- Keep each primitive in its own folder, `src/components/ui/<name>/`
  (component, `*.module.css`, stories, `index.ts` barrel). Import via the folder,
  e.g. `@/components/ui/button`.
- This project styles with **pure CSS Modules**, not Tailwind — the `shadcn` CLI
  is not used (it emits Tailwind). Port new primitives by hand: copy the Radix
  structure, then style with a CSS Module using the design tokens.
- Customize components intentionally; prefer composition over heavy wrappers.

## Do not

- Do not edit generated components randomly.
- Do not add multiple competing UI libraries.
- Do not create duplicate button, input, or dialog systems.

## Review checklist

- Is this using an existing UI primitive?
- Is the variant reusable?
- Is accessibility preserved?

## References

- [ui.shadcn.com](https://ui.shadcn.com)
- `components.json`, `src/components/ui/`
