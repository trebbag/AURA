# SPEC_GAP-1144: M04 Synthetic Workflow DB Harness

Status: Resolved

## Area

M04 process-local synthetic workflow/task database harness.

## Source artifacts

- `docs/spec-gaps/SPEC_GAP-1143-m04-synthetic-workflow-task-persistence-decision.md`
- `packages/workflows/src/index.mjs`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_definition`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_run`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task_assignment`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task_outcome`

## Gap

The build queue asks for a synthetic DB harness after the M04 persistence decision. A real database repository is not yet authorized.

## Decision

Option 1 is selected: add a process-local synthetic database harness over the existing M04 synthetic workflow/task runtime state. The harness may support snapshot, preview-start, assign, complete, reset, and rollback-probe evidence using safe labels only.

Blocked:

- live database connections;
- database clients;
- SQL migrations, SQL generation, or SQL execution;
- durable row persistence;
- audit persistence;
- event emission or consumption;
- workflow routing, workers, queue runners, or schedulers;
- production API exposure;
- product behavior.

## Safe fallback

Return canonical response envelopes from the process-local harness with PHI-safe errors, idempotency labels, source references, and disabled behavior flags.

