# Use the Next.js App Router

## Status

Accepted

## Context

We need a React framework with first-class server rendering, a clear data-fetching
model, and a long support horizon for products built through 2026 and beyond.

## Decision

Use Next.js (16+) with the App Router, Server Components, Server Actions, and
Turbopack. The React Compiler is enabled.

## Consequences

What improves: server-first rendering, smaller client bundles, colocated data
fetching, route groups for product surfaces, built-in image/font optimization, and
a standalone production output for Docker.

Tradeoffs: the App Router and Server Components have a learning curve; server/client
boundaries must be respected carefully; some libraries lag on RSC support.

## Alternatives considered

- Pages Router — simpler mental model but legacy direction.
- Remix / React Router — capable, but smaller ecosystem fit for our stack.
- Vite + custom SSR — more control, much more to maintain.
