# SPEC_GAP-0095 - M17 NP Cockpit Static Shell Readiness

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M17 NP Cockpit static shell readiness.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing or conflicting detail
Executable NP decision support, clinical agenda behavior, encounter support, supervision review, and chart-review behavior are not authorized for this tranche.

## Why Codex cannot decide
Those behaviors require clinical safety, supervision, RBAC/ABAC, audit, workflow, writeback, and human-review rules.

## Safe implementation fallback
Implement static source-detail route shells only.

## Decision options
1. Static source-detail shell only.
2. Disabled API handler scaffolds.
3. Executable NP Cockpit behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. M17 may expose static shell metadata only; clinical decisioning, supervision review execution, API calls, events, audit persistence, workflow routing, writeback, and product behavior remain disabled.

