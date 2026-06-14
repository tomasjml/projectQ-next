# React Best Practices

## Purpose

React provides the component model. In this app most rendering happens in Server
Components; Client Components handle interactivity.

## Use it for

- Component composition.
- Local UI state.
- Forms.
- Interactive client behavior.

## Project conventions

- Prefer Server Components for data loading.
- Keep Client Components small.
- Keep state close to where it is used.
- Extract reusable UI into `components`.
- Extract product-specific UI into `features`.

## Do not

- Do not make everything a Client Component.
- Do not put server secrets in props.
- Do not create global state unless needed.
- Do not overuse effects for derived state.

## Review checklist

- Is `"use client"` necessary?
- Can state be moved closer to the component?
- Are props minimal and safe?
- Are accessibility states handled?

## References

- [react.dev](https://react.dev)
- React Compiler is enabled (`experimental.reactCompiler`) — avoid manual
  memoization unless profiling shows a need.
