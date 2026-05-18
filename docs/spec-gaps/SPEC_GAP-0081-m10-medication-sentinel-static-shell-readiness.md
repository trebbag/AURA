# SPEC_GAP-0081 - M10 Medication Sentinel Static Shell Readiness

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M10 Medication Sentinel static shell readiness.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0074-next-static-shell-expansion-readiness.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing or conflicting detail
Executable medication reconciliation, adherence-risk detection, formulary action, PDMP workflow, refill synchronization, pharmacy calls, and order behavior are not authorized for this tranche.

## Why Codex cannot decide
Those behaviors require source-backed clinical safety, medication safety, RBAC, audit, pharmacy/PDMP boundaries, workflow, and privacy rules.

## Safe implementation fallback
Implement M10 as static source-detail route shells only.

## Decision options
1. Static source-detail shell only.
2. Disabled API handler scaffolds.
3. Executable medication behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. M10 Medication Sentinel may expose static shell metadata only; medication actions, pharmacy calls, orders, API calls, events, audit persistence, workflow routing, writeback, and product behavior remain disabled.

