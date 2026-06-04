# SPEC_GAP-1167: Event Dev Route DB-Backed Synthetic Pilot

Status: Resolved

## Area / Module

M25/M26 synthetic event-envelope dev route review.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/spec-gaps/SPEC_GAP-1165-event-envelope-db-schema-decision.md`
- `docs/spec-gaps/SPEC_GAP-1166-event-envelope-sql-migration-decision.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/events/src/index.mjs`
- `apps/api/src/dev-synthetic-event-db-listener.mjs`

## Gap

The build queue authorized a review of a dev-only route over synthetic event-envelope DB state, but it did not authorize a producer, consumer, event bus, durable event storage, dead-letter persistence, replay execution, workflow advancement, or production exposure.

## Decision

Select Option 1: implement an explicit-start localhost-only dev route over the process-local synthetic event-envelope database harness.

## Safe Implementation Boundary

- Allowed: importable route factory, canonical HTTP-style response builder, process-local synthetic snapshot/record/reset actions, source-backed event catalog validation, idempotent synthetic event keys, PHI-safe errors, and validation/report helpers.
- Forbidden: production listener exposure, public API route registration, producer/consumer registration, event bus middleware, subscriptions, durable event storage, dead-letter persistence, replay execution, workflow advancement, live database access, SQL migrations, SQL execution, audit persistence, RBAC enforcement, external calls, EHR/PM writeback, payer calls, patient messaging, AI execution, clinical behavior, billing behavior, infection-control behavior, or production behavior.

## Acceptance Evidence

- `apps/api/src/dev-synthetic-event-db-listener.mjs`
- `apps/api/src/runtime-transition-checkpoints-73-76.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

