# ADR-0077 · Free web access without invitation token

- Status: accepted (owner decision, 2026-12-05)
- Date: 2026-12-05
- Supersedes (web part of): ADR-0030

## Context

software.yesai.pro is now one of yesAI's free lead magnets (listed at https://leadmagnets.yesai.pro). The owner asked
to remove access credentials: nobody should need an invitation token to use the web app.

## Decision

- `/access` asks only for an email. `POST /api/access` validates the email and issues the same signed workspace
  cookie as before (HMAC over `PRODUCT_ACCESS_TOKEN` + `BETTER_AUTH_SECRET`, so rotating either still invalidates every
  cookie). The email is stored as the workspace contact (ADR-0074).
- The waitlist links are gone from `/access` and `/use`.
- Abuse and cost stay capped by the existing per-workspace and per-client-IP quotas and the AI gateway limits.

## Not changed

- The programmatic API and CLI (`Authorization: Bearer`) still use the token. Opening them without credentials needs
  its own rate-limit design and is a separate decision.
