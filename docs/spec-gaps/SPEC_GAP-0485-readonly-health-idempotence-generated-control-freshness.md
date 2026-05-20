# SPEC_GAP-0485 - Read-only health idempotence generated control freshness

## Status
Resolved with Option 1.

## Area / Module
API runtime / generated-control freshness.

## Source Artifacts
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/generated/build-ledger.md`

## Missing Or Conflicting Detail
Adding SPEC_GAPs and API metadata must not stale generated controls.

## Why Codex Cannot Decide
Generated controls are the build-orchestrator source of truth for zero-gap status.

## Safe Implementation Fallback
Run `pnpm spec:index`, `pnpm spec:index --check`, and `pnpm contracts:check`.

## Recommended Decision Options
1. Option 1: Refresh and verify generated controls.
2. Option 2: Skip generated checks. This is not acceptable.
3. Option 3: Change source specs. This is out of scope.

## Selected Option
Option 1.

## Implementation Boundary
No source spec mutation or product codegen behavior may be added.
