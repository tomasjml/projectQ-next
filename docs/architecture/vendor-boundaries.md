# Vendor Boundaries

The boilerplate uses strong defaults but avoids hard-locking every product into a
single vendor. Each external dependency sits behind a server adapter.

## Adapters

| Concern       | Default            | Lives behind                                     | Alternatives                        |
| ------------- | ------------------ | ------------------------------------------------ | ----------------------------------- |
| Auth          | Auth.js            | `src/server/auth`                                | Clerk, Supabase, Auth0, Better Auth |
| Database      | Drizzle + Postgres | `src/server/db`, `src/server/dal`                | Prisma                              |
| Email         | adapter stub       | `src/server/email`                               | Resend, SES, Postmark               |
| Billing       | adapter stub       | `src/server/billing`                             | Stripe, …                           |
| Analytics     | adapter stub       | `src/server/analytics`                           | PostHog, Amplitude                  |
| Observability | OpenTelemetry      | `src/server/observability`, `instrumentation.ts` | any OTel/Sentry sink                |

## Rule

Product/feature code depends on the **adapter interface**, never the vendor SDK
directly. Swapping a vendor should touch only its adapter module.
