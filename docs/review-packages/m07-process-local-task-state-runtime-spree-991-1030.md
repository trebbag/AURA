# M07 Process-Local Synthetic Task-State Runtime Review Package: Spree 991-1030

## Status

Implemented as the next stacked runtime foundation after PR #17. This package adds an import-only, process-local synthetic M07 task-state runtime in `@aura/api`.

## Scope

Allowed:

- import-only API-style handler functions;
- process-local in-memory synthetic task-state store;
- canonical envelope responses;
- actions `read_snapshot`, `mark_reviewed`, and `reset_synthetic_state`;
- recognized M07 synthetic task keys only;
- visible role scaffolding labels only;
- `auditRef: not_persisted`.

Blocked:

- public API route exposure;
- server listener or router registration;
- database persistence or SQL migration;
- auth/RBAC enforcement;
- audit/access-log persistence;
- event emission, consumption, replay, or dead-letter behavior;
- workflow routing, escalation, or queue mutation;
- EHR/PM writeback;
- patient messaging;
- clinical, billing, claim, medical-necessity, infection-control, AI, or production behavior.

## Traceability

- Module: M07.
- Screens: M07-S01 through M07-S05.
- Data object reference: `aura.m07_visit_prep_task` as source-backed future persistence target only.
- Runtime implementation: `apps/api/src/m07-synthetic-task-state-runtime.mjs`.
- Web integration: static review indicator in `apps/web/app/m07-operational-slice-client.js`.
- SPEC_GAP range: `SPEC_GAP-0991` through `SPEC_GAP-1030`.

## Acceptance Evidence

- The process-local runtime recognizes exactly five synthetic task keys.
- `read_snapshot`, `mark_reviewed`, and `reset_synthetic_state` return canonical envelopes.
- Repeated `mark_reviewed` is idempotent.
- Unknown task keys and unsupported actions return PHI-safe errors without raw-value echo.
- Runtime safety flags prove no server, listener, route registration, database access, audit persistence, events, workflow routing, writeback, messaging, clinical, billing, infection-control, AI, or product behavior.
- The M07 web UI keeps browser-local persistence as the visible default and shows only a static runtime-foundation indicator with no browser network call.

## Next Required Decision

Human review is required before choosing any next runtime lane: database-backed synthetic task persistence, dev-only API route exposure, auth/RBAC enforcement, or audit/access-log persistence.
