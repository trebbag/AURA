# SPEC_GAP-1222: Event Runtime Implementation Decision

Status: Resolved

## Area

Production readiness queue item 130.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/events/src/index.mjs`

## Gap

Event runtime implementation requires event bus selection, producer/consumer semantics, durable storage, replay/dead-letter policy, audit projection, tenant isolation, and healthcare-safety gates. Current event surfaces are validation/import-only/dev-only synthetic foundations.

## Decision

Option 1 is selected: event runtime implementation decision metadata only.

The work may define prerequisites and future gates, but it must not create an event bus or event runtime.

## Safe Fallback

Keep event runtime concepts as source-backed validation metadata and blocked runtime evidence.

## Blocked Runtime Behavior

No event bus, producer runtime, consumer runtime, event emission, event consumption, durable event storage, replay, dead-letter handling, workflow advancement, audit write, database write, or production behavior is authorized.
