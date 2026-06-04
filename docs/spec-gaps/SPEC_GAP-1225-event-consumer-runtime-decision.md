# SPEC_GAP-1225: Event Consumer Runtime Decision

Status: Resolved

## Area

Production readiness queue item 133.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/events/src/index.mjs`

## Gap

Event consumer runtime requires consumer registration, delivery semantics, retry, isolation, dead-letter behavior, ordering policy, and disabled unsafe actions. Current consumer behavior is not executable.

## Decision

Option 1 is selected: event consumer runtime decision metadata only.

The work may define consumer prerequisites and future gates, but it must not consume events.

## Safe Fallback

Keep consumer concepts as catalog-backed metadata and blocked runtime labels.

## Blocked Runtime Behavior

No consumer registration, event consumption, retry worker, database write, audit write, workflow advancement, integration call, patient message, clinical/billing action, or production behavior is authorized.
