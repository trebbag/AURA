# SPEC_GAP-1146: Event Runtime Catalog Enforcement Hardening

Status: Resolved

## Area

Dev-only synthetic event runtime catalog enforcement.

## Source artifacts

- `docs/spec-gaps/SPEC_GAP-1136-dev-only-synthetic-event-runtime-route-exposure.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/events/src/index.mjs`
- `apps/api/src/dev-synthetic-event-runtime-listener.mjs`

## Gap

The synthetic event route must prove it accepts only source-backed catalog event names and schema-version/source-reference labels while rejecting unknown names and legacy aliases safely.

## Decision

Option 1 is selected: add deterministic catalog-enforcement reporting and smoke coverage. Known catalog events remain valid for process-local synthetic recording. Legacy aliases and unknown event names remain rejected.

Blocked:

- event bus middleware;
- producers or consumers;
- event publication, dispatch, or subscription;
- durable event-envelope storage;
- dead-letter creation;
- replay execution;
- workflow advancement;
- integration calls;
- audit persistence;
- product behavior.

## Safe fallback

Return PHI-safe catalog labels, counts, schema versions, source references, and error codes only. Raw unknown event names or legacy aliases are not echoed.

