# SPEC_GAP-1223: Event Envelope Durable Storage Decision

Status: Resolved

## Area

Production readiness queue item 131.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`

## Gap

Event envelope durable storage requires event tables, schema versions, tenant labels, idempotency keys, retention/redaction policy, migration/rollback controls, and PHI-safe logging. Current event envelope storage is process-local synthetic only.

## Decision

Option 1 is selected: event envelope durable storage decision metadata only.

The work may record durable-storage prerequisites and future gates, but it must not persist event envelopes.

## Safe Fallback

Keep event envelopes in import-only/process-local synthetic report state.

## Blocked Runtime Behavior

No SQL migration, SQL execution, event table creation, durable event write, database access, retention job, redaction job, audit write, event emission, event consumption, replay, dead-letter persistence, or production behavior is authorized.
