# SPEC_GAP-0082 - M10 Medication Sentinel Static Shell Implementation

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M10 Medication Sentinel static shell implementation.

## Source artifacts reviewed
- `docs/spec-gaps/SPEC_GAP-0081-m10-medication-sentinel-static-shell-readiness.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`

## Missing or conflicting detail
M10 route review is safe, but executable medication and pharmacy behavior is not yet specified.

## Why Codex cannot decide
The source set does not define executable medication safety, clinical review, pharmacy/PDMP, audit, workflow, or writeback behavior for this tranche.

## Safe implementation fallback
Add five M10 static route shells with source references and disabled actions.

## Decision options
1. Static source-detail route shell implementation.
2. API runtime stubs.
3. Product behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `apps/web` exposes M10 static shells for `M10-S01` through `M10-S05`; no product behavior is implemented.

