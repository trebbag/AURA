# SPEC_GAP-1137: M07 Dev-Only Task-State API Route Decision

Status: Resolved

## Area

M07 AURA PreVisit synthetic task-state runtime.

## Source artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
- `apps/api/src/m07-synthetic-task-state-db-repository.mjs`
- `docs/spec-gaps/SPEC_GAP-1135-m07-database-backed-synthetic-task-state-persistence-foundation.md`

## Gap

The build queue calls for a dev-only M07 task-state API route over the process-local synthetic database harness, but no source artifact specified the route path, allowed methods, envelope behavior, or safety boundary.

## Decision

Option 1 is selected: create one explicit-start localhost-only route over the process-local M07 synthetic database harness.

Allowed:

- route path label `/__aura/dev/m07/synthetic-task-state-db`;
- `GET` for `read_snapshot`;
- `POST` for `mark_reviewed`;
- `DELETE` for `reset_synthetic_state`;
- canonical envelopes;
- PHI-safe errors;
- synthetic task keys only;
- visible role scaffolding only;
- `auditRef: not_persisted`.

Blocked:

- production route exposure;
- public API route registration;
- browser production client transport;
- live database connections;
- SQL migrations or SQL execution;
- audit persistence;
- RBAC/ABAC enforcement;
- event emission or consumption;
- workflow routing;
- EHR/PM writeback;
- payer calls;
- patient messaging;
- AI execution;
- clinical, billing, coding, claim, order, medical-necessity, infection-control, or production behavior.

## Safe fallback

If any input is unknown, unsupported, noisy, or PHI-like, return safe error labels without echoing raw values.

