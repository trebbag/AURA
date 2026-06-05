# SPEC_GAP-1237: RTLS Simulator Then Live Boundary Decision

Status: Resolved

## Area

Production readiness queue item 145.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1_1_PATCHED.json`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`

## Gap

RTLS live boundaries require simulator policy, device identity, anchor trust, room/equipment safety rules, privacy constraints against staff surveillance, event boundaries, and edge adapter setup. Current source artifacts do not authorize live RTLS ingestion.

## Decision

Option 1 is selected: RTLS simulator/live boundary decision metadata only.

The work may define prerequisites and future gates, but it must not ingest live RTLS, track staff, update room/equipment location, or route workflows.

## Safe Fallback

Keep RTLS behavior as simulator-first readiness evidence with live ingestion blocked.

## Blocked Runtime Behavior

No live RTLS ingestion, device sync, staff tracking, room assignment, location update, database write, audit write, event emission, workflow routing, infection-control release, external call, writeback, or production behavior is authorized.
