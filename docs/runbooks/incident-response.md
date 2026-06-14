# Incident Response Runbook

## 1. Detect & declare

- Confirm the signal (alert, error spike, user report).
- Declare an incident and assign a single incident lead.
- Pick a severity (user impact × scope).

## 2. Stabilize

- Mitigate first (roll back, disable a flag, scale up) — fix root cause later.
- See [rollback.md](rollback.md) if a recent deploy is suspect.
- Keep `/api/health`, logs, traces, and error tracking open.

## 3. Communicate

- Post a short status with impact, current action, and next update time.
- Update on a regular cadence until resolved.

## 4. Resolve

- Confirm metrics return to baseline.
- Confirm affected flows work.
- Close the incident.

## 5. Postmortem (blameless)

- Timeline, root cause, contributing factors.
- What detected it, what slowed resolution.
- Concrete action items with owners and dates.
