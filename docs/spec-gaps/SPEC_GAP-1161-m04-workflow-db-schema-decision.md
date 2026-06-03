# SPEC_GAP-1161 - M04 Workflow DB Schema Decision

Status: Resolved

## Area / Module

M04 AURA Work / synthetic workflow and task persistence.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `docs/generated/spec-index.md`
- `packages/workflows/src/index.mjs`

## Missing Or Conflicting Detail

The source SQL includes M04 workflow/task objects, but the current runtime transition does not authorize a live database connection, tenant identity mapping, audit persistence, RBAC enforcement, migration execution, workflow workers, queue runners, schedulers, event-driven workflow advancement, or production API exposure.

## Decision

Option 1 is selected: use the existing M04 workflow/task SQL objects as source-backed schema labels only for synthetic workflow/task review.

The selected source objects for this tranche are:

- `aura.m04_workflow_definition`
- `aura.m04_workflow_run`
- `aura.m04_task`
- `aura.m04_task_assignment`
- `aura.m04_task_outcome`

The following source objects remain deferred until later explicit decisions:

- `aura.m04_queue`
- `aura.m04_sla_policy`
- `aura.m04_escalation_rule`

## Safe Implementation

- Preserve the selected M04 source SQL objects as labels only.
- Preserve synthetic labels only for tenant, workflow keys, task keys, owner roles, outcome labels, due windows, and source references.
- Keep `auditRef` as `not_persisted`.
- Keep permissions as visible role scaffolding only.
- Keep workflow workers, queue runners, schedulers, event-driven advancement, and real workflow routing disabled.
- Keep all real runtime side effects disabled.

## Still Blocked

- live database connection;
- SQL execution;
- durable workflow/task persistence;
- tenant identity resolution;
- RBAC enforcement;
- audit/access-log persistence;
- workflow workers;
- queue runners;
- schedulers;
- event-driven workflow advancement;
- event emission or consumption;
- writeback, patient messaging, AI, clinical, billing, claims, orders, medical necessity, infection-control, or production behavior.
