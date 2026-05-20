# SPEC_GAP-0445 - API event workflow dependency matrix

## Status
Resolved with Option 1.

## Area / Module
API runtime / event and workflow dependencies.

## Source Artifacts
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1_1_PATCHED.json`
- `packages/runtime-governance/src/cross-runtime-decision-dossier.mjs`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Future handlers may need events or workflow routing, but event middleware, replay, dead-letter behavior, and workflow routing remain blocked.

## Why Codex Cannot Decide
Events and workflows create side effects across audit, retries, idempotency, patient communication, writeback, and clinical/billing safety.

## Safe Implementation Fallback
Add static dependency labels proving no event/workflow side effects are activated.

## Recommended Decision Options
1. Option 1: Add event/workflow dependency metadata only.
2. Option 2: Emit events or route workflows now. This is blocked.
3. Option 3: Ignore event/workflow blockers. This is unsafe.

## Selected Option
Option 1.

## Implementation Boundary
No event emission, consumption, replay, dead letters, audit projection, workflow routing, task orchestration, or patient communication may be implemented.
