# SPEC_GAP-0076 - M05 Panel Static Shell Implementation

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M05 Panel static shell implementation.

## Source artifacts reviewed
- `docs/spec-gaps/SPEC_GAP-0075-m05-panel-static-shell-readiness.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`

## Missing or conflicting detail
M05 routes need reviewable shells, but executable panel, campaign, recall, no-show, opportunity, and patient scheduling behavior is not yet safe to implement.

## Why Codex cannot decide
The source set does not yet define executable runtime rules, side effects, RBAC enforcement, audit records, communications, or workflow routing for this tranche.

## Safe implementation fallback
Add five M05 static route shells with all actions disabled and source references visible.

## Decision options
1. Static source-detail route shell implementation.
2. API runtime stubs.
3. Product behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `apps/web` exposes M05 static shells for `M05-S01` through `M05-S05`; no product behavior is implemented.

