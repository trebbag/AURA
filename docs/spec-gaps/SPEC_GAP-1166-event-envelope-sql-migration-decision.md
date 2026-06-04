# SPEC_GAP-1166: Event Envelope SQL Migration Decision

Status: Resolved

## Area / Module

M25/M26 synthetic event-envelope runtime transition.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/spec-gaps/SPEC_GAP-1165-event-envelope-db-schema-decision.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.event_store`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m26_event_envelope`
- `packages/events/src/index.mjs`

## Gap

The source SQL model includes event-envelope objects, but the tranche is not authorized to add migrations, migration scaffolds, SQL generation, or SQL execution.

## Decision

Select Option 1: add no SQL migration and no migration scaffold in this tranche.

## Safe Implementation Boundary

- Allowed: no-migration decision metadata, report helpers, source object labels, and tests proving no SQL migration/scaffold/generation/execution was added.
- Forbidden: SQL migration files, migration runners, SQL statement generation, SQL statement execution, live database connections, durable event storage, dead-letter storage, replay job storage, event bus behavior, audit persistence, RBAC enforcement, workflow advancement, external calls, EHR/PM writeback, payer calls, patient messaging, AI execution, clinical behavior, billing behavior, infection-control behavior, or production behavior.

## Acceptance Evidence

- `packages/events/src/index.mjs`
- `packages/events/src/event-contracts-smoke.mjs`
- `apps/api/src/runtime-transition-checkpoints-73-76.mjs`

