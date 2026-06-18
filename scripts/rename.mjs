#!/usr/bin/env node
/**
 * Project rename script.
 *
 * Derives every name form from the current package.json `name`, then
 * does targeted replacements across the files that matter. Finishes with
 * a ripgrep audit so you can see what (if anything) still needs a manual touch.
 *
 * Usage:
 *   node scripts/rename.mjs --to "my-new-project"
 *   node scripts/rename.mjs --to "my-new-project" --from "next-product-boilerplate"
 *   node scripts/rename.mjs --audit          # just audit, no changes
 *   node scripts/rename.mjs --dry-run --to "my-new-project"
 */

import { readFileSync, writeFileSync, existsSync } from "fs";
import { execSync } from "child_process";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

// ─── CLI args ────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const get = (flag) => {
  const i = args.indexOf(flag);
  return i !== -1 ? args[i + 1] : undefined;
};
const has = (flag) => args.includes(flag);

const toArg = get("--to");
const fromArg = get("--from");
const isDryRun = has("--dry-run");
const auditOnly = has("--audit");

// ─── Name form derivation ────────────────────────────────────────────────────

/** "some-hyphen-string" → "Some Hyphen String" */
function toTitleCase(slug) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** "some-hyphen-string" → "someHyphenString" */
function toCamel(slug) {
  return slug
    .split("-")
    .map((w, i) => (i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join("");
}

/** "some-hyphen-string" → "SomeHyphenString" */
function toPascal(slug) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
}

/** "some-hyphen-string" → "some_hyphen_string" */
function toSnake(slug) {
  return slug.replace(/-/g, "_");
}

/** "some-hyphen-string" → "SOME_HYPHEN_STRING" */
function toUpperSnake(slug) {
  return toSnake(slug).toUpperCase();
}

function deriveForms(slug) {
  return {
    slug,
    display: toTitleCase(slug),
    camel: toCamel(slug),
    pascal: toPascal(slug),
    snake: toSnake(slug),
    upperSnake: toUpperSnake(slug),
    envPrefix: toUpperSnake(slug) + "_",
  };
}

// ─── Current name ────────────────────────────────────────────────────────────

const pkgPath = resolve(ROOT, "package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));

const currentSlug = fromArg ?? pkg.name;
const OLD = deriveForms(currentSlug);

// ─── Audit-only mode ─────────────────────────────────────────────────────────

if (auditOnly) {
  console.log("\n🔍  Auditing for current project name occurrences…\n");
  runAudit(OLD);
  process.exit(0);
}

// ─── Validate new name ───────────────────────────────────────────────────────

if (!toArg) {
  console.error(
    "Error: --to <new-slug> is required.\n" +
      "  Example: node scripts/rename.mjs --to my-app\n" +
      "  Or just audit: node scripts/rename.mjs --audit",
  );
  process.exit(1);
}

// npm package name rules: lowercase, no spaces, hyphens/dots/underscores OK
if (!/^[a-z0-9]([a-z0-9\-._]*[a-z0-9])?$/.test(toArg)) {
  console.error(
    `Error: "${toArg}" is not a valid npm package name.\n` +
      "  Must be lowercase, no spaces. Hyphens, dots, underscores allowed.",
  );
  process.exit(1);
}

const NEW = deriveForms(toArg);

// ─── Print manifest ───────────────────────────────────────────────────────────

console.log("\n📋  Rename manifest\n");
const rows = [
  ["Form", "Old", "New"],
  ["─────────────", "──────────────────────────", "──────────────────────────"],
  ["slug / package", OLD.slug, NEW.slug],
  ["display name", OLD.display, NEW.display],
  ["camelCase", OLD.camel, NEW.camel],
  ["PascalCase", OLD.pascal, NEW.pascal],
  ["snake_case", OLD.snake, NEW.snake],
  ["UPPER_SNAKE", OLD.upperSnake, NEW.upperSnake],
  ["env prefix", OLD.envPrefix, NEW.envPrefix],
];
for (const [form, old, nw] of rows) {
  console.log(`  ${form.padEnd(16)} ${old.padEnd(28)} → ${nw}`);
}

if (isDryRun) {
  console.log("\n⚠️   Dry run — no files were changed.\n");
  process.exit(0);
}

// ─── File replacements ───────────────────────────────────────────────────────

/**
 * Replace all occurrences of `from` with `to` in a file.
 * Skips if the file doesn't exist or `from` isn't found.
 */
function replaceInFile(relPath, replacements) {
  const absPath = resolve(ROOT, relPath);
  if (!existsSync(absPath)) {
    console.log(`  ⚠  Skipped (not found): ${relPath}`);
    return;
  }
  let content = readFileSync(absPath, "utf8");
  let changed = false;
  for (const [from, to] of replacements) {
    if (content.includes(from)) {
      content = content.replaceAll(from, to);
      changed = true;
    }
  }
  if (changed) {
    writeFileSync(absPath, content, "utf8");
    console.log(`  ✅  ${relPath}`);
  } else {
    console.log(`  –  ${relPath} (nothing to replace)`);
  }
}

/**
 * Update a single JSON key in package.json without disturbing the rest.
 */
function updatePackageJson(key, value) {
  const content = readFileSync(pkgPath, "utf8");
  const updated = content.replace(
    new RegExp(`("${key}"\\s*:\\s*)"[^"]*"`),
    `$1"${value}"`,
  );
  writeFileSync(pkgPath, updated, "utf8");
}

console.log("\n🔄  Applying replacements…\n");

// 1. package.json — only the name field
updatePackageJson("name", NEW.slug);
console.log(`  ✅  package.json (name)`);

// 2. src/lib/constants.ts — APP_NAME, SERVICE_NAME (APP_DESCRIPTION intentionally untouched)
replaceInFile("src/lib/constants.ts", [
  [OLD.display, NEW.display],
  [OLD.slug, NEW.slug],
]);

// 3. README.md — title heading and any slug references
replaceInFile("README.md", [
  [OLD.display, NEW.display],
  [OLD.slug, NEW.slug],
  [OLD.snake, NEW.snake],
]);

// 4. docker-compose.yml — container_name uses OLD.snake consistently
replaceInFile("docker-compose.yml", [[OLD.snake, NEW.snake]]);

// 5. docker-compose.prod.yml — same
replaceInFile("docker-compose.prod.yml", [[OLD.snake, NEW.snake]]);

// 6. next.config.ts — uncommon but possible
replaceInFile("next.config.ts", [
  [OLD.display, NEW.display],
  [OLD.slug, NEW.slug],
]);

// 7. app/manifest.ts or app/manifest.json if present
replaceInFile("src/app/manifest.ts", [
  [OLD.display, NEW.display],
  [OLD.slug, NEW.slug],
]);
replaceInFile("src/app/manifest.json", [
  [OLD.display, NEW.display],
  [OLD.slug, NEW.slug],
]);

// 8. Sentry / OpenTelemetry config
for (const f of [
  "sentry.client.config.ts",
  "sentry.server.config.ts",
  "sentry.edge.config.ts",
  "instrumentation.ts",
]) {
  replaceInFile(f, [
    [OLD.display, NEW.display],
    [OLD.slug, NEW.slug],
  ]);
}

// 9. .env files — env prefix and any literal name occurrences
for (const f of [
  ".env",
  ".env.local",
  ".env.development",
  ".env.production",
  ".env.example",
]) {
  replaceInFile(f, [
    [OLD.envPrefix, NEW.envPrefix],
    [OLD.upperSnake, NEW.upperSnake],
    [OLD.slug, NEW.slug],
    [OLD.display, NEW.display],
  ]);
}

// ─── Post-rename audit ───────────────────────────────────────────────────────

console.log("\n🔍  Post-rename audit (remaining occurrences)…\n");
const remainingCount = runAudit(OLD);

if (remainingCount === 0) {
  console.log("  ✅  No occurrences found. Looking clean!\n");
} else {
  console.log(
    `\n  ⚠️   ${remainingCount} occurrence(s) above still reference the old name.`,
  );
  console.log("  Review the list and update manually where needed.\n");
}

// ─── Final checklist ──────────────────────────────────────────────────────────

console.log("📋  Manual checklist (script cannot do these):\n");
const checklist = [
  "Rename the GitHub repository:  gh repo rename " + NEW.slug,
  "Update Vercel project name in Project Settings → General",
  "Update Vercel environment variables (redeploy after)",
  "Update OAuth callback URLs (Auth0 / Clerk / NextAuth providers)",
  "Update Stripe webhook endpoints",
  "Update Sentry project slug",
  "Update PostHog / analytics project name",
  "Run: pnpm install && pnpm typecheck && pnpm lint && pnpm build",
];
for (const item of checklist) {
  console.log(`  □  ${item}`);
}
console.log();

// ─── Helpers ──────────────────────────────────────────────────────────────────

function runAudit(forms) {
  const patterns = [
    forms.slug,
    forms.display,
    forms.pascal,
    forms.camel,
    forms.snake,
    forms.upperSnake,
  ]
    // Deduplicate (camel === slug when single-word names)
    .filter((v, i, arr) => arr.indexOf(v) === i)
    .join("|");

  const cmd = [
    "rg",
    "--color=always",
    "-n",
    "--hidden",
    "--glob=!node_modules",
    "--glob=!.next",
    "--glob=!dist",
    "--glob=!coverage",
    "--glob=!pnpm-lock.yaml",
    "--glob=!package-lock.json",
    `"${patterns}"`,
    ".",
  ].join(" ");

  try {
    const output = execSync(cmd, { cwd: ROOT, encoding: "utf8" });
    const lines = output.trim().split("\n").filter(Boolean);
    if (lines.length > 0) {
      for (const line of lines) {
        console.log("  " + line);
      }
    }
    return lines.length;
  } catch (err) {
    // rg exits 1 when no matches — that's success for us
    if (err.status === 1) return 0;
    console.error("  rg error:", err.message);
    return -1;
  }
}
