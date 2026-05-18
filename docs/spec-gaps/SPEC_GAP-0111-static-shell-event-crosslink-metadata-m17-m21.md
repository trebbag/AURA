# SPEC_GAP-0111 - Static Shell Event Crosslink Metadata for M17-M21

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
Event metadata cross-links for M17-M21.

## Source artifacts reviewed
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/contracts/src/generated/spec-contracts.json`
- M17-M21 static shell catalogs

## Missing or conflicting detail
The static shells should show canonical event traceability without producing, consuming, routing, persisting, replaying, or dead-lettering events.

## Why Codex cannot decide
Executable event runtime remains blocked by prior event-runtime activation policies and future storage/audit/dead-letter/replay decisions.

## Safe implementation fallback
Expose canonical event names as source-trace metadata only.

## Decision options
1. Event cross-link metadata only.
2. Event envelope previews.
3. Executable event runtime.

## Recommended option
Option 1.

## Resolution
Adopt option 1. Canonical event names are surfaced only as static metadata; no event runtime behavior is implemented.

