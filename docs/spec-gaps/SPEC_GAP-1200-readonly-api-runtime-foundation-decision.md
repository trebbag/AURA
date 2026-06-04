# SPEC_GAP-1200: Read-Only API Runtime Foundation Decision

Status: Resolved

## Area

Production readiness queue item 108.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `apps/api/src/index.mjs`

## Gap

Read-only API runtime requires canonical envelopes, validation, error catalogs, auth boundaries, rate limits, PHI-safe responses, listener policy, and no-write guarantees. Current production API exposure remains blocked.

## Decision

Option 1 is selected: read-only API runtime foundation decision metadata only.

The work may define prerequisites for future read-only runtime activation and must not expose a public listener or activate handlers.

## Safe Fallback

Keep existing API surfaces import-only, disabled, or explicit-start dev-only until future API runtime SPEC_GAPs approve exposure.

## Blocked Runtime Behavior

No public API route, production listener, browser production transport, live request handling, database access, auth enforcement, audit persistence, PHI response, write action, or production behavior is authorized.
