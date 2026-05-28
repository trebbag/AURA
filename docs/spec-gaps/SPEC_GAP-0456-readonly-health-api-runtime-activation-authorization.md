# SPEC_GAP-0456 - Read-only health API runtime activation authorization

## Status
Resolved with Option 1.

## Area / Module
API runtime / read-only health metadata endpoint family.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0450-api-first-endpoint-family-selection-recommendation.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The prior checkpoint recommended read-only health metadata endpoints as the first future endpoint family, but it did not authorize a concrete implementation boundary.

## Why Codex Cannot Decide
Endpoint handler activation can change runtime exposure and safety posture unless the activation boundary is explicit.

## Safe Implementation Fallback
Authorize only import-only, read-only health metadata handlers for the 36 source-backed `GET /health` operations.

## Recommended Decision Options
1. Option 1: Activate import-only read-only health metadata handlers and keep all broader API runtime behavior disabled.
2. Option 2: Activate a live API server or broader endpoint family. This is blocked.
3. Option 3: Defer all handler work. This leaves the recommended lowest-risk lane untested.

## Selected Option
Option 1.

## Implementation Boundary
No listener, router, auth enforcement, audit persistence, database access, event/workflow side effect, writeback, external call, clinical behavior, billing behavior, infection-control behavior, AI behavior, or product behavior may be implemented.
