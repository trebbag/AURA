# SPEC_GAP-1224: Event Producer Runtime Decision

Status: Resolved

## Area

Production readiness queue item 132.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/events/src/index.mjs`

## Gap

Event producer runtime requires source-backed event names, payload validation, producer APIs, tenant isolation, idempotency, audit links, failure modes, and no unsafe healthcare automation. Current event producer behavior is not executable.

## Decision

Option 1 is selected: event producer runtime decision metadata only.

The work may define producer prerequisites and future gates, but it must not produce or emit events.

## Safe Fallback

Keep producer concepts as catalog-backed metadata and blocked runtime labels.

## Blocked Runtime Behavior

No producer API, event emission, event bus publish, database write, audit write, workflow advancement, integration call, patient message, clinical/billing action, or production behavior is authorized.
