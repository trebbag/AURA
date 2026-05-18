# SPEC_GAP-0089 - Static Shell Route Generation Idempotence

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
Route generation idempotence for the new static-shell tranche.

## Source artifacts reviewed
- `docs/generated/build-ledger.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `packages/contracts/src/generated/spec-contracts.json`

## Missing or conflicting detail
The new static route catalogs need deterministic checks so repeated gates do not stale generated artifacts.

## Why Codex cannot decide
Route order and screen coverage must come from generated contracts, not implementation assumptions.

## Safe implementation fallback
Assert stable source-derived routes and counts in smoke tests and harness coverage.

## Decision options
1. Static route idempotence checks.
2. Runtime route generation.
3. Manual unchecked route list.

## Recommended option
Option 1.

## Resolution
Adopt option 1. New route catalogs remain generated-contract-aligned and deterministic; no runtime route generation or product behavior is implemented.

