# TypeScript Best Practices

## Purpose

TypeScript gives the codebase static safety. Strict mode is on; runtime data is
validated with Zod.

## Project conventions

- Use strict mode.
- Avoid `any`.
- Prefer `unknown` for untrusted input.
- Validate runtime data with Zod.
- Use explicit return types for exported server functions.
- Keep shared types close to the feature that owns them.

## Do not

- Do not silence errors with `as any`.
- Do not trust external API types without validation.
- Do not export giant shared type files.

## Review checklist

- Are untrusted inputs validated?
- Are server function return types safe?
- Are types colocated with the feature?
- Is the type readable?

## References

- [typescriptlang.org/docs](https://www.typescriptlang.org/docs/)
- `tsconfig.json` (strict, `@/*` → `src/*`)
