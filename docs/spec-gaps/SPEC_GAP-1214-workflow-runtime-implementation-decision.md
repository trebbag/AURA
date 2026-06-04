# SPEC_GAP-1214: Workflow Runtime Implementation Decision

Status: Resolved

## Area

Production readiness queue item 122.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/workflows/src/index.mjs`

## Gap

Workflow runtime implementation requires durable semantics, worker model, queue runner, scheduler, state transition rules, idempotency, retry, rollback, observability, audit, RBAC, database storage, and event correlation. Current workflow package remains synthetic/import-only or explicit-start dev-only.

## Decision

Option 1 is selected: workflow runtime implementation decision metadata only.

The work may define workflow runtime prerequisites, but it must not start workers or route workflows.

## Safe Fallback

Keep M04 workflow state in process-local synthetic harnesses and decision reports only.

## Blocked Runtime Behavior

No workflow worker, queue runner, scheduler, durable workflow state, task mutation, event-driven advancement, retry runtime, audit persistence, database access, external call, or production behavior is authorized.
