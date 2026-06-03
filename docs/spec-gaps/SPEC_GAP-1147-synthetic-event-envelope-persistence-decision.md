# SPEC_GAP-1147: Synthetic Event Envelope Persistence Decision

Status: Resolved

## Area

Synthetic event-envelope persistence boundary.

## Source artifacts

- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.event_store`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m26_event_envelope`
- `packages/events/src/index.mjs`

## Gap

The build queue asks for synthetic event-envelope persistence decisions, but database storage, tenant identity mapping, idempotency, reset, rollback, audit, dead-letter, and bus behavior are not authorized.

## Decision

Option 1 is selected: define a persistence decision packet and process-local-only boundary. Source SQL object names may be referenced as labels. Durable event-envelope storage remains blocked.

Blocked:

- durable event storage;
- database connections;
- SQL migrations or execution;
- event bus middleware;
- event producers or consumers;
- audit projections;
- dead-letter persistence;
- replay execution;
- workflow advancement;
- external integration calls;
- patient messaging;
- AI, clinical, billing, infection-control, or production behavior.

## Safe fallback

Use process-local synthetic envelope records with idempotent keys, schema labels, source references, reset/rollback probes, and `auditRef: not_persisted`.

