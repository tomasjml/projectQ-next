# Rollback Runbook

## When to roll back

- Health checks fail after deploy.
- Error rate or latency spikes beyond threshold.
- A critical user or payment flow is broken.

## Application rollback

1. Redeploy the previous known-good image/tag.
2. Confirm `/api/health` responds.
3. Confirm the critical flows work.
4. Confirm error rate and latency return to baseline.

## Database considerations

- Application rollback is safe only if the schema is backward-compatible with the
  previous app version. Prefer expand/contract migrations so old and new code can
  run against the same schema.
- If a migration must be reversed, follow [migrations.md](migrations.md) and the
  documented rollback strategy for that change. Restore from backup only as a last
  resort.

## After rollback

- Open an incident if user impact occurred (see [incident-response.md](incident-response.md)).
- Capture the root cause before re-attempting the release.
