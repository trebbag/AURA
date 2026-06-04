# SPEC_GAP-1164: M04 Dev Route Workflow DB-Backed Pilot

Status: Resolved

## Area / Module

M04 AURA Work - synthetic workflow/task runtime transition.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `packages/workflows/src/index.mjs`
- `apps/api/src/m04-dev-synthetic-workflow-db-listener.mjs`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_definition`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_run`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task_assignment`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task_outcome`

## Gap

The build queue authorized a review of a dev-only route over the M04 synthetic workflow database harness, but it did not authorize production exposure, live database access, SQL execution, workflow workers, workflow routing, or event-driven workflow advancement.

## Decision

Select Option 1: implement an explicit-start localhost-only dev route over the existing process-local synthetic workflow database harness.

## Safe Implementation Boundary

- Allowed: importable route factory, canonical HTTP-style response builder, process-local synthetic snapshot/reset/start/assign/complete actions, idempotency labels, source SQL object labels, PHI-safe error labels, and validation/report helpers.
- Forbidden: production listener exposure, public API route registration, live database connections, external database access, SQL migrations, SQL generation/execution, workers, queue runners, schedulers, workflow routing, event emission/consumption, audit persistence, RBAC enforcement, EHR/PM writeback, payer calls, patient messaging, AI execution, clinical behavior, billing behavior, infection-control behavior, or production behavior.

## Acceptance Evidence

- `apps/api/src/m04-dev-synthetic-workflow-db-listener.mjs`
- `apps/api/src/runtime-transition-checkpoints-73-76.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

