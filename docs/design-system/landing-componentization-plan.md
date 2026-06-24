# Landing Page Componentization Plan

Source design: `docs/FinalQeepLandingandStyle.html` (single-file HTML/CSS/JS prototype).
Target: the App Router marketing route `src/app/(marketing)/page.tsx`, built from Atomic-Design components per `AGENTS.md`.

This plan decomposes the prototype into components, maps each to what already exists, lists what to add/update, and records the trade-offs (and the cases where the obvious decomposition is _wrong_).

---

## 1. What already exists (inventory)

**Atoms** (`src/components/atoms/`): `badge`, `button`, `card`, `eyebrow`, `highlight`, `input`, `label`, `pill`, `separator`, `tear`, `toggle`.

**Molecules** (`src/components/molecules/`): `email-capture`, `faq`, `field`, `pricing-card`, `ticket`.

**Tokens** (`src/styles/globals.css`): full Qeep system — palette, `--clip-*` + `--clip-path-*`, `--space-*`, `--fold-*`, `--shadow-hard*`, `--ease*`, `--dur-*`, `.dark` poster inversion, and a `prefers-reduced-motion` reset. Tokens are comprehensive; **no new tokens are required** for this work.

**Current page**: `(marketing)/page.tsx` is still the generic starter (Badge / Card / Separator). The Qeep landing has **not** been built yet — primitives exist, composition does not.

---

## 2. Section-by-section decomposition

Legend: ✅ reuse as-is · 🔧 reuse with an update · 🆕 build new.

### Global chrome

| Prototype element                     | Component                           | Status                                 |
| ------------------------------------- | ----------------------------------- | -------------------------------------- |
| `.cursor` custom cursor               | `CustomCursor` (client)             | 🆕 — _but see §5; recommend dropping_  |
| `.scroll-progress`                    | `ScrollProgress` (client)           | 🆕 atom                                |
| `.qeep-logo` SVG (nav + footer)       | `Logo`                              | 🆕 atom (used 2×)                      |
| `nav` + burger + `.nav-menu`          | `SiteHeader` (organism)             | 🆕 — composes `Logo`, `Pill`, `Button` |
| `.nav-ticket` live counter            | `Pill`                              | 🔧 add ticking behavior                |
| `footer`                              | `SiteFooter` (organism)             | 🆕                                     |
| `.reveal` / `.reveal-scale` scroll-in | `useReveal` hook / `Reveal` wrapper | 🆕 utility                             |

### Hero

| Element                            | Component           | Status                                  |
| ---------------------------------- | ------------------- | --------------------------------------- |
| `.hero-eyebrow`                    | `Eyebrow`           | ✅                                      |
| `h1` with line-mask reveal         | `DisplayHeading`    | 🆕 atom (shared by every section title) |
| `.hl` color block                  | `Highlight`         | ✅                                      |
| `.flipword` WAIT⇄STAY              | `FlipWord` (client) | 🆕 atom                                 |
| email form + note + success        | `EmailCapture`      | 🔧 add success/note slots               |
| `.ticket` ×2                       | `Ticket`            | ✅                                      |
| `.arcade-scene` 3D machine         | `ArcadeMachine`     | 🆕 **bespoke art** (see §5)             |
| `.sq`, `.ghost-block`, `.name-tag` | `FloatingDecor`     | 🆕 decorative, page-local               |

### The Cost

| Element                         | Component                                  | Status     |
| ------------------------------- | ------------------------------------------ | ---------- |
| eyebrow + title                 | `Eyebrow` + `DisplayHeading` + `Highlight` | ✅         |
| `.mega` stat ×3 (count-up)      | `StatCard` + `CountUp` (client)            | 🆕         |
| `.cost-quote`                   | inline in section                          | —          |
| `.queue-lane` live walkaway sim | `QueueLane` (client)                       | 🆕 bespoke |

### Marquees

| Element                                     | Component                  | Status                          |
| ------------------------------------------- | -------------------------- | ------------------------------- |
| `.announce` ticker                          | `Marquee`                  | 🆕 atom (reused by poster wall) |
| `.tilt-marquee` poster wall + `.spin-stamp` | `PosterWall` + `SpinStamp` | 🆕 bespoke art                  |

### Zig-zag panels (×2)

| Element                                      | Component                 | Status                                                   |
| -------------------------------------------- | ------------------------- | -------------------------------------------------------- |
| panel shell (text + visual, flip, dark tone) | `Panel` (organism)        | 🆕 — props `tone`, `flip` (kills inline-style overrides) |
| `.builder` interactive app assembler         | `FeatureBuilder` (client) | 🆕 — reuses `Toggle` + `PhoneFrame`                      |
| `.qr-scene` QR→phone                         | `QrScene`                 | 🆕 bespoke; reuses `PhoneFrame`                          |
| `.tear` dividers                             | `Tear`                    | ✅ (confirm `flip-tone` variant)                         |

### Brand

| Element                       | Component                                           | Status                            |
| ----------------------------- | --------------------------------------------------- | --------------------------------- |
| eyebrow + mega + cycling word | `Eyebrow` + `DisplayHeading` + `CycleWord` (client) | 🆕 `CycleWord`                    |
| `.phone3d` device + screen    | `PhoneFrame` + `AppScreen`                          | 🆕 (device used 3×)               |
| `.orbit-tag` callouts         | `OrbitTag`                                          | 🆕 decorative                     |
| `.brand-tabs`                 | `Tabs` (client)                                     | 🆕 molecule (proper ARIA tablist) |

### Features rail

| Element                                                    | Component                                                 | Status                                                    |
| ---------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| `.feat-card` (span/color variants)                         | `FeatureCard`                                             | 🆕 molecule (do **not** reuse `Card` — different anatomy) |
| live demos: queue / wheel / stamps / chat / typing / fresh | one `QueueStatus` primitive + small per-card client demos | 🆕 (see §4 DRY win)                                       |

### Pricing / FAQ / CTA

| Element                        | Component                                  | Status                                            |
| ------------------------------ | ------------------------------------------ | ------------------------------------------------- |
| `.price-card` ×3               | `PricingCard`                              | ✅                                                |
| `.faq-item` accordion          | `Faq`                                      | ✅ (replaces the prototype's global `toggleFaq`)  |
| CTA form + trust + now-serving | `EmailCapture` + `Pill` + `DisplayHeading` | 🔧 EmailCapture needs a stacked/full-width layout |

---

## 3. Existing components to update

- **EmailCapture** 🔧 — hero uses inline field+button; CTA uses a full-width stacked `cta-input`/`btn-cta`. Add a `layout="inline" | "stacked"` (or `size`) variant and optional `note` / success-message slots, so both call sites use one component instead of page-level `handleSignup`.
- **Pill** 🔧 — `nav-ticket` ticks/flips as you scroll and `cta-now-serving` is a static value. Keep `Pill` presentational; add a thin `LiveTicketPill` client wrapper (or `animated` prop) rather than baking timers into the atom.
- **Button** 🔧 — verify variants cover: orange→black (nav), black→orange (panel), lime-on-dark (panel 2). `accent` = lime exists; likely need an `inverse`/`ink` variant + arrow-affix support. Confirm against `button.module.css` before adding.
- **Tear** ✅/🔧 — confirm `flip-tone` and explicit dark/`background` overrides are exposed as props, not inline styles.
- **Highlight / Eyebrow / Ticket / Toggle / Faq / PricingCard** ✅ — cover their prototype usages without change.

---

## 4. The biggest reuse win (DRY)

The "queue number" motif is re-implemented **seven** times: `nav-ticket`, hero `ticket`, `arc-screen`, `builder-phone`, brand `bc-queue-box`, `qr-phone`, and the features `qdemo`. Extract **one** `QueueStatus` primitive (label / number / wait / progress) and compose it everywhere. Likewise the phone shell appears 3× (`builder-phone`, `qr-phone`, `phone3d`) — extract one `PhoneFrame` and slot different screen content. These two extractions remove the most duplication and keep the queue narrative visually consistent.

---

## 5. Self-critique — where the naive decomposition is wrong, and the correction

1. **Don't atomize one-off art.** `ArcadeMachine`, `PosterWall`/`SpinStamp`, `QueueLane`, `CustomCursor`, `OrbitTag`, `FloatingDecor` are single-use decoration. Promoting them to `atoms`/`molecules` adds API surface and stories for zero reuse. **Correction:** only promote genuinely reusable pieces (`Logo`, `Marquee`, `CountUp`, `StatCard`, `FeatureCard`, `PhoneFrame`, `QueueStatus`, `Tabs`, `DisplayHeading`, `FlipWord`, `CycleWord`, `SiteHeader`, `SiteFooter`, `Panel`). Keep bespoke art as route-colocated section components.

2. **There is no organisms/template layer yet.** `AGENTS.md` defines only atoms + molecules. Landing _sections_ are organisms. **Correction:** decide via a short ADR in `docs/decisions/` — recommended: colocate page-specific sections in `src/app/(marketing)/_sections/`, and add a small `src/components/organisms/` only for cross-page shells (`SiteHeader`, `SiteFooter`). Update `AGENTS.md` once chosen.

3. **Keep client islands tiny.** Per "Server Components by default," sections are static content. Only the interactive leaves (`FlipWord`, `FeatureBuilder`, `Tabs`, `CountUp`, `CycleWord`, `QueueLane`, scroll/cursor, marquee pause) need `"use client"`. Section organisms stay server components passing data down — don't mark whole sections client.

4. **Port styles to modules + variants, never inline.** The prototype leans on inline overrides (`style="background:var(--black)"`, the `F6` feature card flex overrides, colored panel CTAs). These must become variant props (`Panel tone="dark"`, `FeatureCard wide`, `Button variant="inverse"`) — `AGENTS.md` forbids hardcoded values/inline styles.

5. **Improve on the prototype's a11y, don't copy it.** `brand-tabs` need real `role="tablist"`/`tab`/`tabpanel` + arrow-key handling; `FlipWord` needs a keydown handler to match its `role="button"`; gray mono notes (`#888` on paper) are borderline for WCAG AA — route the final build through the `design:accessibility-review` skill. Decorative pieces correctly stay `aria-hidden`.

6. **Respect reduced motion in JS, not just CSS.** `globals.css` resets CSS animation, but JS-driven effects (`CountUp`, `Marquee`, cursor, `QueueLane`) must check `matchMedia("(prefers-reduced-motion: reduce)")` — as the prototype's `reduceMotion` flag already does. Carry that into a shared `usePrefersReducedMotion` hook.

7. **Reconsider the custom cursor entirely.** It's `pointer: fine`-only, adds an accessibility/QA cost, and carries little product value. Recommend dropping it (or making it an explicit opt-in) rather than porting.

---

## 6. Suggested build order

1. Foundation atoms: `Logo`, `DisplayHeading`, `Marquee`, `CountUp`, `QueueStatus`, `PhoneFrame`. Update `EmailCapture`, `Pill`, `Button`.
2. Molecules: `FeatureCard`, `Tabs`, `StatCard`, `FlipWord`, `CycleWord`.
3. Organisms/shells: `SiteHeader`, `SiteFooter`, `Panel`.
4. Route sections in `(marketing)/_sections/`: Hero, Cost, Panels, Brand, Features, Pricing, FAQ, CTA + bespoke art.
5. Assemble `page.tsx`; add stories; run `design:accessibility-review` + Playwright on the form flows.

## 7. Documentation gap to fix

`AGENTS.md` points to `docs/design-system/atomic-components.md` — **this file does not exist.** Create it (catalog of atoms/molecules + when to use each) alongside this plan, or correct the reference.
