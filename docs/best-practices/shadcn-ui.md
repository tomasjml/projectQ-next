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

- Keep generated components in `src/components/ui`.
- Customize components intentionally.
- Prefer composition over heavy wrappers.
- Document major design changes.
- Add more primitives with `pnpm dlx shadcn@latest add <name>`.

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
