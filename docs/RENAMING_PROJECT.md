# Renaming the project

This boilerplate ships a rename script that handles every in-repo name form automatically. Follow the checklist below to cover the parts that can't be scripted.

## 1. Branch first

```bash
git switch -c rename/my-new-project
```

## 2. Run the script

```bash
pnpm rename --to my-new-project
# or with npm/yarn: node scripts/rename.mjs --to my-new-project
```

The script will:

- Print a rename manifest (all name forms: slug, display, camelCase, snake_case, etc.)
- Update `package.json` name
- Update `src/lib/constants.ts` (APP_NAME, SERVICE_NAME)
- Update `README.md`
- Update `docker-compose.yml` / `docker-compose.prod.yml` container names
- Update env files (`.env`, `.env.example`, etc.) for env-prefix occurrences
- Update any manifest, Sentry/OTEL config, or Next config files it finds
- Run a ripgrep audit and print remaining occurrences you need to handle manually

### Dry-run first

```bash
pnpm rename --to my-new-project --dry-run
```

Prints the manifest without touching any files.

### Audit only

```bash
pnpm audit:names
```

Searches for all current name forms in the repo. Useful before and after renaming.

## 3. Manual steps (the script can't do these)

### Git / GitHub

```bash
# Update the remote after renaming the repo on GitHub
git remote set-url origin https://github.com/your-org/my-new-project.git

# Or use GitHub CLI
gh repo rename my-new-project
```

GitHub Actions hosted from a renamed repo are **not** redirected — update any external callers immediately.

### Vercel

1. Project Settings → General → rename the project
2. Project Settings → Environment Variables → update any name-specific vars
3. Redeploy (env var changes only apply to new deployments)
4. If the project was linked locally, re-link:

```bash
rm -rf .vercel
vercel link
vercel env pull .env.local
```

### OAuth / Auth providers

Update redirect/callback URLs in:

- Auth0 / Clerk / NextAuth provider dashboards
- Google OAuth console
- GitHub OAuth app settings

### Other services

| Service               | What to update            |
| --------------------- | ------------------------- |
| Stripe                | Webhook endpoint URLs     |
| Sentry                | Project slug in dashboard |
| PostHog / Mixpanel    | Project name              |
| Datadog               | Service name tag          |
| Upstash / PlanetScale | Database/project name     |

## 4. Validate

```bash
pnpm install          # regenerates lockfile if package name changed
pnpm typecheck
pnpm lint
pnpm build
pnpm audit:names      # should return zero matches
```

## 5. Commit and open a PR

```bash
git add -A
git commit -m "chore: rename project to my-new-project"
gh pr create
```

---

## Name forms reference

Given a slug `my-new-project`, the script derives:

| Form           | Value             |
| -------------- | ----------------- |
| slug / package | `my-new-project`  |
| Display name   | `My New Project`  |
| camelCase      | `myNewProject`    |
| PascalCase     | `MyNewProject`    |
| snake_case     | `my_new_project`  |
| UPPER_SNAKE    | `MY_NEW_PROJECT`  |
| Env prefix     | `MY_NEW_PROJECT_` |

The display name is used in `APP_NAME` and any UI-facing strings. The slug goes into `package.json`. The snake form is used for Docker container names and the env prefix pattern.
