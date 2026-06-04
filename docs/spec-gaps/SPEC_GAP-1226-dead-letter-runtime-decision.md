# SPEC_GAP-1226: Dead-Letter Runtime Decision

Status: Resolved

## Area

Production readiness queue item 134.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/events/src/index.mjs`

## Gap

Dead-letter runtime requires storage, redaction, operator workflow, retry/replay boundaries, audit persistence, and PHI-safe evidence. Current dead-letter handling is import-only preview metadata.

## Decision

Option 1 is selected: dead-letter runtime decision metadata only.

The work may define dead-letter prerequisites and future gates, but it must not persist dead letters or run operator workflows.

## Safe Fallback

Keep dead-letter examples as PHI-safe synthetic preview records and blocked runtime evidence.

## Blocked Runtime Behavior

No dead-letter storage, dead-letter queue, replay execution, operator workflow mutation, database write, audit write, event emission, event consumption, workflow advancement, or production behavior is authorized.
