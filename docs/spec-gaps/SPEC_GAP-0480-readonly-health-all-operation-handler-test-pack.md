# SPEC_GAP-0480 - Read-only health all operation handler test pack

## Status
Resolved with Option 1.

## Area / Module
API runtime / health handler tests.

## Source Artifacts
- `apps/api/src/api-stubs-smoke.mjs`
- `packages/contracts/src/index.mjs`

## Missing Or Conflicting Detail
All 36 health operations need deterministic coverage.

## Why Codex Cannot Decide
Partial coverage could hide a missing module health handler.

## Safe Implementation Fallback
Assert every health descriptor has a callable import-only handler and returns source-backed metadata.

## Recommended Decision Options
1. Option 1: Add smoke coverage for all 36 handlers.
2. Option 2: Test one representative handler only. This is insufficient.
3. Option 3: Add network tests. This is out of scope without a listener.

## Selected Option
Option 1.

## Implementation Boundary
Tests call in-process functions only and do not perform HTTP requests.
