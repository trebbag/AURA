# SPEC_GAP-0452 - API runtime acceptance test pack

## Status
Resolved with Option 1.

## Area / Module
API runtime / acceptance test planning.

## Source Artifacts
- `AGENTS.md`
- `apps/api/src/api-stubs-smoke.mjs`
- `docs/generated/build-ledger.md`

## Missing Or Conflicting Detail
Future endpoint activation requires acceptance tests, but no handlers are implemented in this tranche.

## Why Codex Cannot Decide
Adding handler tests for unimplemented behavior would overclaim runtime readiness.

## Safe Implementation Fallback
Define acceptance-test categories as static metadata only.

## Recommended Decision Options
1. Option 1: Add test-pack metadata and smoke assertions for disabled state.
2. Option 2: Add live endpoint tests now. This is blocked.
3. Option 3: Skip acceptance planning. This weakens future activation review.

## Selected Option
Option 1.

## Implementation Boundary
No handler tests, network tests, database tests, audit persistence tests, or product workflow tests may be added until runtime behavior is approved.
