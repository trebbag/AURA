# SPEC_GAP-0098 - M18 Patient Concierge Static Shell Implementation

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M18 Patient Concierge static shell implementation.

## Source artifacts reviewed
- `docs/spec-gaps/SPEC_GAP-0097-m18-patient-concierge-static-shell-readiness.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing or conflicting detail
Routes can be reviewed, but executable patient communication behavior is not specified.

## Why Codex cannot decide
The current source set does not authorize runtime side effects for this tranche.

## Safe implementation fallback
Add five M18 static route shells with source references and disabled actions.

## Decision options
1. Static route shell implementation.
2. API runtime stubs.
3. Product behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `apps/web` exposes M18 static shells for `M18-S01` through `M18-S05`; no product behavior is implemented.

