# SPEC_GAP-0099 - M19 Command Center Static Shell Readiness

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M19 Command Center static shell readiness.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing or conflicting detail
Executable flow optimization, delay prediction, intervention approval, staff-load adjustment, capacity simulation, and autopilot recommendations are not authorized for this tranche.

## Why Codex cannot decide
Those behaviors require safety limits, human approval, RBAC/ABAC, audit, workflow, event runtime, and operational safety tests.

## Safe implementation fallback
Implement static source-detail route shells only.

## Decision options
1. Static source-detail shell only.
2. Disabled API handler scaffolds.
3. Executable command-center optimization behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. M19 may expose static shell metadata only; flow optimization, intervention approval, autopilot behavior, API calls, events, audit persistence, workflow routing, writeback, and product behavior remain disabled.

