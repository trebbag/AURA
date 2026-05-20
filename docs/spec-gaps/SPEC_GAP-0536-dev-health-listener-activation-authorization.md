# SPEC_GAP-0536 - Dev-only health listener activation authorization

## Status
Resolved with Option 1.

## Area / Module
API runtime / dev-only health metadata listener.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0527-api-first-live-exposure-lane-recommendation.md`
- `docs/spec-gaps/SPEC_GAP-0535-api-listener-human-review-checkpoint.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Target
Authorize only an explicit local/dev listener for the 36 read-only health metadata handlers.

## Missing Or Conflicting Detail
Prior checkpoints recommended this lane but did not authorize implementation.

## Why Codex Cannot Decide
Any broader listener, non-health endpoint, production/cloud exposure, authorization enforcement, audit persistence, database access, event/workflow side effect, API client transport, writeback, or product behavior remains outside the approved source boundary and requires a later explicit SPEC_GAP.

## Safe Implementation Fallback
Implement only an explicit-start localhost listener for health metadata routes; no auto-start or production exposure.

## Recommended Decision Options
1. Option 1: Implement only the dev-only read-only health metadata listener boundary.
2. Option 2: Implement a production listener or broader API runtime now. This is blocked.
3. Option 3: Add non-health endpoint handlers now. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
This tranche may add an explicit-start localhost-only dev listener for the 36 generated `GET /api/v6.1/mXX/health` operations, deterministic start/close helpers, PHI-safe response/error serialization, route/negative-path/lifecycle tests, generated-control refreshes, ledger entries, and PR evidence. It must not expose non-health endpoints, auto-start on import, bind to non-localhost addresses, deploy to cloud, enforce auth/RBAC, parse auth tokens, create or persist audit records, access databases, emit events, route workflows, call identity or external systems, provision Azure resources, perform writeback, send patient communications, implement clinical/billing/infection-control/AI behavior, or implement product behavior.
