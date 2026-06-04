# SPEC_GAP-1198: M04 Workflow/Task Persistence Runtime Decision

Status: Resolved

## Area

Production readiness queue item 106.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/spec-gaps/SPEC_GAP-1161-m04-workflow-db-schema-decision.md`
- `docs/spec-gaps/SPEC_GAP-1182-level-6-workflow-runtime-readiness-decision.md`

## Gap

M04 workflow/task persistence requires durable workflow records, task records, owner assignment, state transition semantics, rollback, worker policy, and audit persistence. These are not executable yet.

## Decision

Option 1 is selected: runtime decision metadata only.

The work may define future M04 persistence prerequisites and block workers, queue runners, schedulers, and durable mutation.

## Safe Fallback

Keep M04 workflow/task state process-local synthetic and non-routing until future DB/workflow/audit decisions are approved.

## Blocked Runtime Behavior

No durable workflow records, task mutation, workflow routing, worker activation, scheduler, queue runner, event-driven advancement, audit persistence, or production behavior is authorized.
