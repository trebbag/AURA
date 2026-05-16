# AURA Staff Web App

`@aura/web` is still a controlled scaffold. It now includes a static Next.js runtime shell for source-trace review, but it does not add route handlers, API calls, database access, workflow behavior, live integration reads/writes, PHI, or product functionality.

Current implemented scope:

- source-traceable M07 PreVisit route/screen shell contracts;
- shell metadata for `M07-S01` through `M07-S05`;
- static Next.js pages for the five source-cataloged `/app/m07/*` route shells;
- a source-specified static detail blueprint for `M07-S01` covering required layout zones, view-model fields, guardrails, and state behavior references;
- static render contracts for loading, empty, ready, needs-review, human-review-required, integration-stale, offline-degraded, permission-denied, and error states;
- action surfaces explicitly marked disabled until future source-backed implementation includes RBAC enforcement, audit logging, healthcare-safety tests, and approved behavior.

Run local checks from the repository root:

```bash
pnpm --filter @aura/web test
pnpm --filter @aura/web build
```

Future UI work must keep using the front-end screen catalog, route map, component registry, RBAC matrix, module registry, test plan, and AGENTS.md. If a screen behavior is missing or contradictory, create a `SPEC_GAP` rather than inventing functionality.
