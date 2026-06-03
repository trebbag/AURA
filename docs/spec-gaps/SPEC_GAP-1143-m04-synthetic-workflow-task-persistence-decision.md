# SPEC_GAP-1143: M04 Synthetic Workflow/Task Persistence Decision

Status: Resolved

## Area

M04 synthetic workflow and task persistence boundary.

## Source artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/spec-gaps/SPEC_GAP-1132-import-only-m04-synthetic-workflow-foundation.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_definition`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_run`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task_assignment`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task_outcome`
- `packages/workflows/src/index.mjs`

## Gap

M04 now has import-only synthetic workflow/task state. The next queue item asks for database-backed synthetic persistence decisions, but tenant mapping, idempotency, reset/seed policy, audit behavior, rollback, and worker/routing behavior are not authorized.

## Decision

Option 1 is selected: define a persistence decision packet only. M04 workflow/task persistence may be represented by source SQL object labels and process-local synthetic harness evidence. Actual database access remains blocked.

Blocked:

- live database reads or writes;
- SQL migrations or SQL execution;
- durable workflow/task persistence;
- workflow workers, queue runners, schedulers, or routing;
- event emission or event consumption;
- audit persistence;
- RBAC enforcement;
- EHR/PM writeback;
- payer calls;
- patient messaging;
- AI execution;
- clinical, billing, claim, order, medical-necessity, or infection-control behavior;
- production behavior.

## Safe fallback

Use source-backed table labels and canonical envelopes to preview persistence boundaries with `auditRef: not_persisted`, visible role scaffolding only, and no raw-value echo.

