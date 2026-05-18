# SPEC_GAP-0078 - M06 Access Static Shell Implementation

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M06 Access static shell implementation.

## Source artifacts reviewed
- `docs/spec-gaps/SPEC_GAP-0077-m06-access-static-shell-readiness.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`

## Missing or conflicting detail
M06 route review is safe, but executable scheduling and access decisions are not yet specified.

## Why Codex cannot decide
The source set does not define executable runtime side effects, schedule mutation, patient communication, or healthcare safety acceptance for this tranche.

## Safe implementation fallback
Add five M06 static route shells with source references and disabled actions.

## Decision options
1. Static source-detail route shell implementation.
2. API runtime stubs.
3. Product behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `apps/web` exposes M06 static shells for `M06-S01` through `M06-S05`; no product behavior is implemented.

