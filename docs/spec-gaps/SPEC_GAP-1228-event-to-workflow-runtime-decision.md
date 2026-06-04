# SPEC_GAP-1228: Event-to-Workflow Runtime Decision

Status: Resolved

## Area

Production readiness queue item 136.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/workflows/src/index.mjs`

## Gap

Event-to-workflow runtime requires approved event triggers, correlation storage, workflow advancement policy, idempotency, actor binding, audit persistence, and healthcare-safety gates. Current correlation is import-only metadata.

## Decision

Option 1 is selected: event-to-workflow runtime decision metadata only.

The work may define correlation prerequisites and future gates, but it must not advance workflows from events.

## Safe Fallback

Keep event-to-workflow relationships as source-linked correlation labels and blocked runtime evidence.

## Blocked Runtime Behavior

No event consumption, workflow advancement, workflow routing, correlation persistence, database write, audit write, event emission, task mutation, clinical/billing action, patient message, or production behavior is authorized.
