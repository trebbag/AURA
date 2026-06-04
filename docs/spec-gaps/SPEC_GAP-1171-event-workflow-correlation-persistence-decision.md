# SPEC_GAP-1171: Event-Workflow Correlation Persistence Decision

Status: Resolved

## Area / Module

M04 event-to-workflow correlation persistence boundary.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/spec-gaps/SPEC_GAP-1151-event-to-workflow-correlation-decision.md`
- `docs/spec-gaps/SPEC_GAP-1152-event-to-workflow-correlation-preview.md`
- `docs/spec-gaps/SPEC_GAP-1161-m04-workflow-db-schema-decision.md`
- `docs/spec-gaps/SPEC_GAP-1162-m04-workflow-sql-migration-decision.md`
- `docs/spec-gaps/SPEC_GAP-1163-m04-workflow-db-adapter-preview.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/workflows/src/index.mjs`

## Gap

The repository can show event-to-workflow correlation labels, but it has not authorized persisted correlation records, event consumption, event emission, workflow advancement, task creation from events, durable workflow persistence, audit persistence, or worker activation.

## Decision

Select Option 1: define event-workflow correlation persistence as a metadata-only decision packet.

## Safe Implementation Boundary

- Allowed: source-backed event labels, workflow labels, task labels, idempotency boundary labels, audit boundary labels, no-advancement policy, `auditRef: not_persisted`, visible permission scaffolding, report helpers, validation helpers, and smoke tests.
- Forbidden: persisting correlation records, consuming events, emitting events, advancing workflows, creating workflow tasks from events, live database access, SQL execution, audit persistence, RBAC enforcement, worker activation, queue runners, schedulers, external calls, EHR/PM writeback, payer calls, patient messaging, AI execution, clinical behavior, billing behavior, infection-control behavior, or production behavior.

## Acceptance Evidence

- `packages/workflows/src/index.mjs`
- `packages/workflows/src/workflow-runtime-smoke.mjs`
- `apps/api/src/runtime-transition-checkpoints-77-81.mjs`

