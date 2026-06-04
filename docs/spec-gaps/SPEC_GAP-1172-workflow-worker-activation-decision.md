# SPEC_GAP-1172: Workflow Worker Activation Decision

Status: Resolved

## Area / Module

M04 workflow worker, queue runner, scheduler, and event-driven advancement boundary.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/spec-gaps/SPEC_GAP-1132-import-only-m04-synthetic-workflow-foundation.md`
- `docs/spec-gaps/SPEC_GAP-1143-m04-synthetic-workflow-task-persistence-decision.md`
- `docs/spec-gaps/SPEC_GAP-1144-m04-synthetic-workflow-db-harness.md`
- `docs/spec-gaps/SPEC_GAP-1171-event-workflow-correlation-persistence-decision.md`
- `packages/workflows/src/index.mjs`

## Gap

The runtime foundation includes synthetic M04 workflow and task state, but it has not authorized any workflow worker, scheduler, queue runner, Temporal-like runtime, event-driven advancement, workflow routing, durable persistence, RBAC enforcement, audit persistence, or production behavior.

## Decision

Select Option 1: define workflow worker activation as blocked until future prerequisite decisions are complete.

## Safe Implementation Boundary

- Allowed: prerequisite matrix, blocked worker surface count, no-worker policy, `auditRef: not_persisted`, visible permission scaffolding, report helpers, validation helpers, and smoke tests.
- Forbidden: starting workers, registering workflow workers, registering queue runners, registering schedulers, starting a Temporal-like runtime, consuming events, emitting events, advancing workflows from events, routing workflows, creating tasks from events, live database access, durable persistence, audit persistence, RBAC enforcement, external calls, EHR/PM writeback, payer calls, patient messaging, AI execution, clinical behavior, billing behavior, infection-control behavior, or production behavior.

## Acceptance Evidence

- `packages/workflows/src/index.mjs`
- `packages/workflows/src/workflow-runtime-smoke.mjs`
- `apps/api/src/runtime-transition-checkpoints-77-81.mjs`

