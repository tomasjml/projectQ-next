# Use pnpm

## Status

Accepted

## Context

We need a fast, disk-efficient, deterministic package manager that works well in
CI and Docker, pinned via Corepack.

## Decision

Use pnpm 11 (managed by Corepack, pinned via the `packageManager` field). Install
with `--frozen-lockfile` in CI and Docker.

## Consequences

What improves: fast installs, a content-addressed store, strict dependency
resolution that catches phantom dependencies, and reproducible builds.

Tradeoffs: pnpm's strict `node_modules` layout can surprise tools that assume a
hoisted layout; native build scripts must be explicitly approved
(`allowBuilds` in `pnpm-workspace.yaml`).

## Alternatives considered

- npm — ubiquitous but slower and less strict.
- Yarn — capable, but pnpm's store and strictness fit better.
