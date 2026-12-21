# Security policy

## Reporting a vulnerability

Report security issues privately instead of opening a public issue:

1. Open a private advisory under **Security → Advisories → Report a vulnerability** on GitHub.
2. Include reproduction steps, affected files or versions, and any suggested fix.

## Security defaults in this template

- `nuxt-security` and `public/_headers` configure CSP with SRI hashes, HSTS, COOP, CORP, `X-Content-Type-Options`, `X-Frame-Options`, and `Referrer-Policy`.
- Never place secrets in `runtimeConfig.public` or `NUXT_PUBLIC_*` environment variables. Store secrets in Cloudflare Workers secrets (`wrangler secret put`) or GitHub Actions repository secrets.
- Configure edge rate limiting with Cloudflare WAF rules instead of an in-memory isolate limiter.
