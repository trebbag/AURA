# SPEC_GAP-0101 - M20 AssetOps Static Shell Readiness

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M20 AssetOps static shell readiness.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing or conflicting detail
Executable asset assignment, par-level updates, EVS turnover routing, equipment cleaning status changes, maintenance tasks, and inventory updates are not authorized for this tranche.

## Why Codex cannot decide
Those behaviors require asset, infection-control, inventory, audit, workflow, RBAC/ABAC, and safety rules.

## Safe implementation fallback
Implement static source-detail route shells only.

## Decision options
1. Static source-detail shell only.
2. Disabled API handler scaffolds.
3. Executable AssetOps behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. M20 may expose static shell metadata only; asset operations, inventory mutation, room release, API calls, events, audit persistence, workflow routing, writeback, and product behavior remain disabled.

