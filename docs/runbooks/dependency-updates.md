# Dependency Updates Runbook

Dependabot opens weekly PRs for npm and GitHub Actions (`.github/dependabot.yml`).

## Process

1. Review the changelog/release notes for the bumped package.
2. Let CI run (typecheck, lint, unit, build, E2E).
3. For minor/patch updates with green CI and reviewed notes — merge.
4. For major updates — read the migration guide, test locally, update code/docs.

## Higher-risk packages

Give extra scrutiny to: `next`, `react`, `next-auth`, `drizzle-orm`,
`drizzle-kit`, `tailwindcss`. Verify the app boots and key flows work locally.

## Supply-chain hygiene

- Review what each new/updated package does and who maintains it.
- Keep the lockfile committed; install with `--frozen-lockfile` in CI.
- Optional local hardening: a package-manager firewall (e.g. Socket) if the team approves.

## Checklist

- Are release notes reviewed?
- Is CI green?
- For majors, are breaking changes handled and docs updated?
