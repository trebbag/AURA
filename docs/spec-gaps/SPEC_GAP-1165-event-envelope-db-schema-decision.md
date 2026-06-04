# SPEC_GAP-1165: Event Envelope DB Schema Decision

Status: Resolved

## Area / Module

M25/M26 synthetic event-envelope runtime transition.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.event_store`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m26_event_envelope`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/events/src/index.mjs`

## Gap

The next runtime tranche needs source-backed schema usage for synthetic event envelopes, but durable event storage, event-bus behavior, dead-letter storage, replay storage, tenant identity mapping, audit projection, and retention policy remain unapproved.

## Decision

Select Option 1: use `aura.event_store` and `aura.m26_event_envelope` as source SQL object labels only for synthetic event-envelope review.

## Safe Implementation Boundary

- Allowed: schema decision metadata, selected/deferred source object labels, synthetic tenant label policy, process-local idempotency boundary, reset/rollback labels, audit boundary labels, event catalog counts, and validation/report helpers.
- Forbidden: durable event persistence, event bus transport, producer/consumer registration, dead-letter persistence, replay job persistence, live database access, SQL execution, audit persistence, RBAC enforcement, workflow advancement, external calls, EHR/PM writeback, payer calls, patient messaging, AI execution, clinical behavior, billing behavior, infection-control behavior, or production behavior.

## Acceptance Evidence

- `packages/events/src/index.mjs`
- `packages/events/src/event-contracts-smoke.mjs`
- `apps/api/src/runtime-transition-checkpoints-73-76.mjs`

