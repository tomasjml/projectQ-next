# AI Coding Agent Best Practices

## Purpose

Keep AI coding agents productive and safe in this repository.

## Project conventions

- Keep `AGENTS.md` updated.
- Tell agents to read installed Next.js docs (`node_modules/next/dist/docs/`).
- Keep architecture rules explicit.
- Add product-specific rules outside generated sections.

## Do not

- Do not let agents invent outdated Next.js patterns.
- Do not let agents bypass tests.
- Do not let agents place server code in client files.

## Review checklist

- Did the agent follow App Router conventions?
- Did the agent preserve server/client boundaries?
- Did the agent update docs when changing architecture?

## References

- `AGENTS.md`, `CLAUDE.md`
