# Database Migration Runbook

## Rules

- Migrations must be reviewed.
- Backward-compatible migrations are preferred.
- Destructive migrations require explicit approval.
- Migrations should run before the app version that depends on them.
- Rollback strategy must be documented for risky changes.

## Before running

- Confirm backup exists.
- Confirm target database.
- Confirm migration diff.
- Confirm app compatibility.

## Running

```bash
pnpm db:generate   # generate from schema changes (in development)
pnpm db:migrate    # apply (as a separate release step, never on app startup)
```

## After running

- Confirm migration completed.
- Confirm app boots.
- Confirm affected flows work.
