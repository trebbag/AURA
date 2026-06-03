# SPEC_GAP-1151: Event-to-Workflow Correlation Decision

Status: Resolved

## Area

Safe event-to-workflow correlation labels between the event catalog and M04 synthetic workflows.

## Source artifacts

- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M04`
- `packages/events/src/index.mjs`
- `packages/workflows/src/index.mjs`
- `docs/spec-gaps/SPEC_GAP-1132-import-only-m04-synthetic-workflow-foundation.md`
- `docs/spec-gaps/SPEC_GAP-1131-import-only-synthetic-event-runtime-foundation.md`

## Gap

The build queue asks for a correlation decision. Correlating event names to workflow labels can be useful, but event consumption, event emission, and workflow advancement are not authorized.

## Decision

Option 1 is selected: allow metadata-only correlation labels between source-backed M04 event names, workflow definitions, workflow runs, task labels, and source references.

Blocked:

- event consumption;
- event emission;
- event-to-workflow advancement;
- workflow task creation from events;
- queue routing;
- workers or schedulers;
- durable event/workflow persistence;
- audit persistence;
- product behavior.

## Safe fallback

Expose only correlation labels, source references, counts, and disabled behavior flags. A later SPEC_GAP is required before adding any executable correlation preview or workflow advancement behavior.

