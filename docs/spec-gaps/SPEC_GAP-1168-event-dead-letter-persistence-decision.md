# SPEC_GAP-1168: Event Dead-Letter Persistence Decision

Status: Resolved

## Area / Module

M25/M26 synthetic event dead-letter runtime boundary.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/spec-gaps/SPEC_GAP-1149-event-dead-letter-replay-decision-packet.md`
- `docs/spec-gaps/SPEC_GAP-1165-event-envelope-db-schema-decision.md`
- `docs/spec-gaps/SPEC_GAP-1166-event-envelope-sql-migration-decision.md`
- `docs/spec-gaps/SPEC_GAP-1167-event-dev-route-db-backed-synthetic-pilot.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `packages/events/src/index.mjs`

## Gap

The source model includes `aura.m25_dead_letter_event`, but the current runtime tranche has not authorized durable dead-letter storage, payload redaction rules, retention, audit persistence, replay eligibility, RBAC enforcement, live database access, or production event behavior.

## Decision

Select Option 1: define dead-letter persistence as a metadata-only decision packet.

## Safe Implementation Boundary

- Allowed: source SQL object label, tenant-label boundary, idempotency-label boundary, redaction boundary, retention boundary, no-replay policy, `auditRef: not_persisted`, visible permission scaffolding, report helpers, validation helpers, and smoke tests.
- Forbidden: creating dead-letter records, persisting dead-letter records, reading or updating durable dead-letter rows, replaying events from dead letters, event bus behavior, producer/consumer behavior, workflow advancement, live database access, SQL execution, audit persistence, RBAC enforcement, external calls, EHR/PM writeback, payer calls, patient messaging, AI execution, clinical behavior, billing behavior, infection-control behavior, or production behavior.

## Acceptance Evidence

- `packages/events/src/index.mjs`
- `packages/events/src/event-contracts-smoke.mjs`
- `apps/api/src/runtime-transition-checkpoints-77-81.mjs`

