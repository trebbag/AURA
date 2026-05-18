# SPEC_GAP-0070 - Reference Clinic Scenario Catalog

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M34 Developer Platform, reference clinic synthetic scenario metadata.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `packages/test-fixtures/src/index.mjs`

## Missing or conflicting detail
The reference clinic model is source-backed, but expanding into generated patient-like fixtures is not approved.

## Why Codex cannot decide
Scenario generation can imply patient states, clinical risk, billing readiness, infection-control routing, or workflow behavior.

## Safe implementation fallback
Expose a static scenario catalog summarizing source-backed fixture metadata only.

## Decision options
1. Static scenario catalog only.
2. Generate synthetic scenario records.
3. Seed runtime fixtures.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `referenceClinicScenarioCatalog` records 4 NPs, 4 MAs, 30-minute slots, and chart-review queue metadata without creating patient records.
