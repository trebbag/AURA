# SPEC_GAP-1227: Replay Runtime Decision

Status: Resolved

## Area

Production readiness queue item 135.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/events/src/index.mjs`

## Gap

Replay runtime requires authorization, dry-run policy, bounded replay, audit persistence, replay job storage, idempotency, and explicit healthcare-safety gates preventing clinical/billing automation. Current replay support is preview-only.

## Decision

Option 1 is selected: replay runtime decision metadata only.

The work may define replay prerequisites and future gates, but it must not execute replay jobs.

## Safe Fallback

Keep replay as dry-run preview metadata with disabled execution labels.

## Blocked Runtime Behavior

No replay execution, replay job persistence, event re-emission, workflow advancement, database write, audit write, integration call, patient message, clinical/billing action, or production behavior is authorized.
