# SPEC_GAP-1148: Synthetic Event DB Harness

Status: Resolved

## Area

Process-local synthetic event-envelope database harness.

## Source artifacts

- `docs/spec-gaps/SPEC_GAP-1147-synthetic-event-envelope-persistence-decision.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.event_store`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m26_event_envelope`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/events/src/index.mjs`

## Gap

The build queue asks for a synthetic event DB harness after the persistence decision. A real durable event store is not yet authorized.

## Decision

Option 1 is selected: add a process-local synthetic event-envelope repository with idempotent record, snapshot, reset, and rollback-probe helpers. It may only store safe labels and counts in memory.

Blocked:

- live database access;
- durable event-envelope persistence;
- SQL generation/execution;
- audit persistence;
- event bus behavior;
- producer/consumer wiring;
- dead-letter persistence;
- replay execution;
- workflow advancement;
- product behavior.

## Safe fallback

Unknown event names, legacy aliases, unsupported actions, and noisy keys return PHI-safe error labels and never echo raw values.

