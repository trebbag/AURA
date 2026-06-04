# SPEC_GAP-1215: M04 Workflow Transition Runtime Decision

Status: Resolved

## Area

Production readiness queue item 123.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `packages/workflows/src/index.mjs`

## Gap

M04 workflow transition runtime requires allowed transition tables, actor binding, tenant/site guardrails, idempotency, undo/rollback, audit writes, RBAC checks, database persistence, queue behavior, and healthcare-safety review. Current M04 workflow state is synthetic and non-durable.

## Decision

Option 1 is selected: M04 workflow transition runtime decision metadata only.

The work may define transition prerequisites and future gates, but it must not execute workflow transitions.

## Safe Fallback

Keep M04 transition examples as process-local synthetic previews and blocked runtime labels.

## Blocked Runtime Behavior

No task state transition execution, assignment mutation, completion mutation, workflow routing, worker handoff, database write, audit write, event emission, patient message, clinical/billing action, or production behavior is authorized.
