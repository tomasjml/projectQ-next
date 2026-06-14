# Release Runbook

## Pre-release

- Confirm CI is green.
- Confirm migrations have been reviewed.
- Confirm env variables exist in target environment.
- Confirm feature flags are set correctly.
- Confirm security-sensitive changes were reviewed.

## Release

- Run database migrations.
- Build the app.
- Deploy the app.
- Check `/api/health`.
- Check logs.
- Check error tracking.
- Check Web Vitals after traffic.

## Post-release

- Monitor errors.
- Monitor latency.
- Monitor auth flows.
- Monitor payment/webhook flows if applicable.
