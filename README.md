# AURA

AURA ClinicOS is currently in controlled foundation-build mode. The repository should only advance through source-of-truth indexing, monorepo scaffolding, shared contract generation, synthetic-only fixtures, scaffold contracts, and static runtime shells before product behavior is implemented.

## Current build scope

This scaffold provides deterministic checks for the source-of-truth map, the shared metadata contract package, the synthetic fixture package, M07 API/event/RBAC/audit scaffold contracts, the first static Next.js staff-web route shells, and the first source-specified static detail blueprint for `M07-S01`. It does not implement endpoints, product UI behavior, services, database migrations, workflows, AI behavior, EHR/payer/RTLS integrations, clinical actions, billing actions, writeback behavior, or live data paths.

## First-build command sequence

Run these from the repository root:

```bash
pnpm spec:index
pnpm contracts:generate
pnpm contracts:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

The root `lint`, `typecheck`, `test`, and `build` scripts run a source-of-truth preflight first, then execute package-level scripts across existing tool/package workspaces. README-only app and service directories are intentionally not treated as runtime packages yet.

## Shared contracts

`@aura/contracts` exports generated source-of-truth metadata only. It is safe for future packages to import this metadata for traceability, but it must not be treated as implemented product behavior.

The contract smoke test confirms:

- generated SPEC_GAP count is zero;
- source artifact counts match the generated contract package;
- synthetic/source-of-truth safety flags remain enabled;
- product behavior remains marked as not implemented.

Future packages may use `@aura/contracts` for typed traceability IDs and metadata lookup helpers such as `getModule`, `getScreen`, `getRoute`, `getOperation`, `getEvent`, `getRbacGrantsForModule`, and `getTestsForModule`. These helpers are not authorization, validation, workflow, database, clinical, billing, AI, or writeback logic.

## Synthetic test fixtures

`@aura/test-fixtures` exports synthetic-only reference clinic metadata for deterministic future tests:

- four NPs at the reference site;
- one MA assigned per NP;
- 30-minute default visit slots;
- one autonomous owner NP;
- three non-autonomous NPs with chart-review obligations;
- scenario identifiers for AWV/IPPE, TCM, chronic follow-up, telehealth, respiratory-risk, procedure, RPM, non-autonomous NP chart review, auth-denial review, and dirty-room block.

These exports are metadata only. They do not compute readiness, route work, enforce permissions, emit events, access databases, write back to EHR/payer systems, or make clinical, billing, coding, authorization, infection-control, supervision, or room-release decisions.

## Staff web shell contracts

`@aura/web` currently exports M07 PreVisit route and screen shell metadata and renders static Next.js route shells for the five source-cataloged M07 screens and routes:

- `M07-S01` at `/app/m07/pre-visit-command-center`;
- `M07-S02` at `/app/m07/day-before-scrub-board`;
- `M07-S03` at `/app/m07/huddle-board`;
- `M07-S04` at `/app/m07/readiness-lock-console`;
- `M07-S05` at `/app/m07/np-handoff-builder`.

These shells include traceability to generated contracts, synthetic scenario IDs, accessibility shell requirements, disabled action surfaces, and static render output for required states. `M07-S01` also renders source-specified static detail metadata for required layout zones, view-model fields, guardrails, and state behavior references. These exports and pages do not add interactive product behavior, API calls, authorization enforcement, workflow routing, event emission, database access, EHR/PM writeback, patient messaging, clinical decisioning, billing/coding behavior, infection-control routing, supervision decisions, or live data.

## PreVisit scaffold contracts

`@aura/previsit-scaffold` exports M07 API operation stubs, event interface metadata, RBAC role scaffolds, and audit scaffold metadata from `@aura/contracts`.

These exports are traceability contracts only. They do not implement endpoint handlers, request validation, response envelopes, authorization, RBAC evaluation, permission-denied UI, event payload validation, event producers/consumers, retries, dead letters, audit logging, audit persistence, database access, workflow routing, writeback, live integrations, or clinical/revenue/infection-control/supervision/AI decisions.

## Safety boundary

Use synthetic data only. Do not add real PHI, live EHR/PM, payer, claims, RTLS, SMS, device, or production identity integrations during scaffold work. Do not implement autonomous diagnosis, final coding, final charges, final medical necessity, clinical orders, claim submission, care denial, collections pressure, or Level 5/autopilot behavior.
