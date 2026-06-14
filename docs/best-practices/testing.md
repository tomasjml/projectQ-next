# Testing Best Practices

## Purpose

Confidence that critical behavior works. Vitest for units/components, Playwright
for real user flows.

## Project conventions

- Use Vitest for units.
- Use React Testing Library for component behavior.
- Use Playwright for critical flows.
- Prefer E2E tests for async Server Component behavior.
- Add factories for test data (`src/test/factories`).

## Do not

- Do not test implementation details.
- Do not rely on test ordering.
- Do not mock everything in integration tests.
- Do not skip failed tests in CI.

## Review checklist

- Does this feature have the right level of test?
- Is the critical user flow covered?
- Is the test deterministic?

## References

- [vitest.dev](https://vitest.dev) · [playwright.dev](https://playwright.dev)
- `vitest.config.mts`, `playwright.config.ts`, `e2e/`
