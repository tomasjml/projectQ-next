# Tailwind CSS Best Practices

## Purpose

Tailwind CSS v4 is the styling system. Design tokens are defined as CSS variables
in `src/styles/globals.css` and exposed to Tailwind via `@theme inline`.

## Project conventions

- Use design tokens.
- Use utility classes for layout and spacing.
- Use component variants for repeated UI patterns.
- Keep global CSS minimal.

## Do not

- Do not create random one-off colors.
- Do not duplicate component variants.
- Do not use Tailwind classes to hide bad component boundaries.

## Review checklist

- Are tokens used consistently?
- Should repeated classes become a variant?
- Does the component remain readable?

## References

- [tailwindcss.com/docs](https://tailwindcss.com/docs)
- `src/styles/globals.css`, `postcss.config.mjs`
