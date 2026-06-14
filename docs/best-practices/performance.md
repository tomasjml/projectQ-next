# Performance Best Practices

## Purpose

Fast by default. Server Components, the React Compiler, and Next.js optimizations
do most of the work — keep the client bundle small.

## Project conventions

- Render on the server by default; ship minimal client JavaScript.
- Use `next/image` and `next/font` for assets.
- Stream with Suspense and `loading.tsx` for slow data.
- Let the React Compiler handle memoization; avoid premature `useMemo`/`useCallback`.
- Paginate and bound database queries.

## Do not

- Do not turn whole pages into Client Components.
- Do not import large libraries into shared client code.
- Do not block rendering on non-critical data.
- Do not use wildcard remote image domains.

## Review checklist

- Is the client bundle for this route small?
- Are images and fonts optimized?
- Is slow data streamed rather than blocking?
- Are Web Vitals within target after changes?

## References

- [web.dev/vitals](https://web.dev/articles/vitals)
- `next.config.ts`, `src/app/_components/web-vitals.tsx`
