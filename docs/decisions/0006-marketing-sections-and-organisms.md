# Marketing sections live beside the route; add a thin organisms layer

## Status

Accepted

## Context

`AGENTS.md` originally defined only two component layers — atoms and molecules.
Building the Qeep landing page (`docs/FinalQeepLandingandStyle.html`) introduced
two kinds of composition that don't fit cleanly in either layer:

1. **Cross-page shells** (`SiteHeader`, `SiteFooter`, the zig-zag `Panel`) that
   are reusable organisms.
2. **Page-specific sections** (Hero, Cost, Brand, Features, Pricing, FAQ, CTA)
   and **single-use bespoke art** (the arcade cabinet, walkaway lane, poster
   wall, QR scene). Promoting these to the shared library would add API surface
   and stories for components with exactly one caller.

## Decision

- Add a small `src/components/organisms/` layer for genuinely cross-page shells:
  `SiteHeader`, `SiteFooter`, `Panel`.
- Keep page-specific sections and their bespoke art colocated with the route in
  `src/app/(marketing)/_sections/<section>/`, each with its own CSS module. The
  `_sections/index.ts` barrel is the page's only entry point to them.
- Keep client interactivity at the leaves: section organisms are Server
  Components by default; only the interactive islands (`FlipWord`, `Tabs`,
  `CountUp`, builder/QR/brand/feature demos, scroll/marquee) are `"use client"`.

## Consequences

What improves: the shared library only contains components with real reuse;
the landing's one-off art stays out of it; the queue-number, phone-shell, and
section-title motifs are factored into reusable primitives (`QueueStatus`,
`PhoneFrame`, `DisplayHeading`) used across sections.

Tradeoffs: a third component layer to learn, and a second home for
"organism-ish" code (route `_sections/` vs `components/organisms/`). The rule of
thumb — _reused across pages → `organisms/`; specific to this page → route
`_sections/`_ — keeps the split predictable.

## Alternatives considered

- Put every section in `components/organisms/` — pollutes the shared library
  with single-use page code and bespoke art.
- Keep everything in `page.tsx` — one unreadable mega-file; no separation of the
  static shell from the interactive islands.
