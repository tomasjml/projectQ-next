# Observability Best Practices

## Purpose

See what production is doing: traces, errors, latency, Web Vitals, structured logs.

## Project conventions

- Use `instrumentation.ts`.
- Use OpenTelemetry-compatible setup.
- Track Web Vitals.
- Track server errors.
- Use structured logs.
- Add request IDs when possible.

## Do not

- Do not log secrets.
- Do not rely only on console logs in production.
- Do not ship without error tracking.

## Review checklist

- Will production errors be visible?
- Are slow requests traceable?
- Are Web Vitals tracked?

## References

- [opentelemetry.io](https://opentelemetry.io)
- `src/instrumentation.ts`, `src/app/_components/web-vitals.tsx`,
  `src/server/observability/logger.ts`
