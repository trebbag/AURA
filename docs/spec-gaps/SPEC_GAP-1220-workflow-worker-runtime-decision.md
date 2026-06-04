# SPEC_GAP-1220: Workflow Worker Runtime Decision

Status: Resolved

## Area

Production readiness queue item 128.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/workflows/src/index.mjs`

## Gap

Workflow worker runtime requires explicit worker ownership, queue runner semantics, scheduler policy, idempotency, retry, health checks, dead-letter boundaries, audit persistence, and production operations controls. Current workflow runtime is import-only/dev-only synthetic preview.

## Decision

Option 1 is selected: workflow worker runtime decision metadata only.

The work may record worker prerequisites and future gates, but it must not start workers, queues, schedulers, or workflow routing.

## Safe Fallback

Keep worker concepts as disabled runtime labels and import-only report evidence.

## Blocked Runtime Behavior

No workflow worker, queue runner, scheduler, retry worker, event-driven workflow advancement, database write, audit write, event emission, event consumption, notification, clinical/billing action, or production behavior is authorized.
