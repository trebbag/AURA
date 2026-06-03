# SPEC_GAP-1152: Event-to-Workflow Correlation Preview

Status: Resolved

## Area

Import-only event-to-workflow correlation preview for M04 synthetic workflow metadata.

## Source artifacts

- `docs/spec-gaps/SPEC_GAP-1151-event-to-workflow-correlation-decision.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M04`
- `packages/events/src/index.mjs`
- `packages/workflows/src/index.mjs`

## Gap

Checkpoint 61 asks for correlation reports linking event names, workflow labels, task labels, source references, and disabled behavior flags. The source artifacts do not authorize event consumption, event emission, event-to-workflow advancement, worker execution, durable correlation storage, or product behavior.

## Decision

Option 1 is selected: add import-only, metadata-only correlation preview helpers and reports over source-backed M04 event labels and synthetic M04 workflow/task labels.

Allowed:

- source-backed event names;
- workflow labels;
- task labels;
- source references;
- disabled behavior flags;
- PHI-safe unknown-event failures;
- `auditRef: not_persisted`;
- visible permission scaffolding only.

Blocked:

- event emission;
- event consumption;
- workflow advancement;
- workflow task creation from events;
- worker or queue runner activation;
- durable correlation persistence;
- audit persistence;
- API calls;
- external calls;
- product behavior.

## Safe fallback

Return labels and disabled behavior flags only. Unknown event inputs return safe labels without raw-value echo.

