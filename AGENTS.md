<!-- BEGIN:nextjs-agent-rules -->

# Next.js: ALWAYS read docs before coding

Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`. Your training data is outdated. The installed Next.js docs are the source of truth for this repository.

<!-- END:nextjs-agent-rules -->

# Project rules

## Architecture

Use the App Router.

Prefer Server Components by default.

Use Client Components only for browser APIs, event handlers, stateful UI, or interactive components.

Keep Server Actions thin.

Put database logic in `src/server/dal`.

Use `server-only` for server modules.

## Security

Never expose secrets to the client.

Never import server modules into Client Components.

Validate all Server Action inputs.

Authenticate and authorize inside every mutation.

## Styling

Use pure CSS — CSS Modules (`*.module.css`) co-located with each component, plus the global design tokens in `src/styles/globals.css`. No Tailwind.

shadcn/ui-derived primitives live one-per-folder in `src/components/ui/<name>/` (component, `*.module.css`, stories, `index.ts` barrel), styled with CSS Modules and the `--color-*` / `--radius-*` tokens.

Style via CSS Modules; avoid inline styles except trivial one-offs. Do not reintroduce a utility-class framework unless documented.

## Testing

Use Vitest for unit tests.

Use Playwright for critical user flows.

## Docker

Production builds must use the standalone Next.js output.

Do not add secrets to Docker images.

## Where things live

- Architecture decisions: `docs/decisions/`.
- Best practices per technology: `docs/best-practices/`.
- Operational runbooks: `docs/runbooks/`.
- Read the relevant best-practices doc before changing a stack pattern.
