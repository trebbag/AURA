# SPEC_GAP-0494 - Read-only health next runtime blocker index

## Status
Resolved with Option 1.

## Area / Module
API runtime / next blocker index.

## Source Artifacts
- `docs/generated/build-ledger.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
After health handlers, the next runtime expansion must remain blocked until reviewed.

## Why Codex Cannot Decide
Adding listeners, auth, audit, database access, non-health endpoints, or API client transport requires separate decisions.

## Safe Implementation Fallback
Record blockers in the ledger and stop at human review.

## Recommended Decision Options
1. Option 1: Keep all broader API runtime work blocked after Spree 487.
2. Option 2: Continue into listener or non-health endpoints. This is blocked.
3. Option 3: Continue into auth/audit/database work. This requires a new SPEC_GAP.

## Selected Option
Option 1.

## Implementation Boundary
No broader runtime activation may occur without a later explicit SPEC_GAP.
