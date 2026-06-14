# Accessibility Best Practices

## Purpose

The product should be usable by everyone. shadcn/ui + Radix give accessible
primitives; the rest is our responsibility.

## Project conventions

- Use semantic HTML and the shadcn/ui primitives (built on Radix).
- Every interactive control is keyboard reachable and focus-visible.
- Provide labels for inputs (`<Label htmlFor>`).
- Maintain WCAG AA color contrast using the design tokens.
- Respect `prefers-reduced-motion`.

## Do not

- Do not remove focus outlines without a visible replacement.
- Do not convey meaning by color alone.
- Do not build custom controls when an accessible primitive exists.
- Do not use non-descriptive link/button text.

## Review checklist

- Can the flow be completed with the keyboard only?
- Are labels and roles correct?
- Is contrast sufficient?
- Are images given meaningful `alt` text?

## References

- [w3.org/WAI/WCAG21/quickref](https://www.w3.org/WAI/WCAG21/quickref/)
- [radix-ui.com](https://www.radix-ui.com)
