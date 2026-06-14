# Security Best Practices

## Purpose

Keep the product safe by default: validated input, authorized mutations, protected
secrets, secure headers.

## Project conventions

- Validate all inputs.
- Authorize all mutations.
- Use server-only for secrets and database access.
- Add CSP before production.
- Verify webhooks.
- Use strict cookies.
- Keep dependencies reviewed (Dependabot enabled).

## Do not

- Do not trust client input.
- Do not expose secrets through `NEXT_PUBLIC_`.
- Do not log tokens.
- Do not skip auth checks because a page is protected.

## Review checklist

- Is input validated?
- Is auth checked?
- Are secrets protected?
- Are logs safe?
- Are third-party packages reviewed?

## Headers & CSP

Baseline security headers are set in `next.config.ts` (`X-Frame-Options`,
`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`). Add a strict
Content-Security-Policy in `src/proxy.ts` once the third-party script list is known.

## References

- [owasp.org](https://owasp.org)
- `next.config.ts`, `src/proxy.ts`
