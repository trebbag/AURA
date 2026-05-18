# SPEC_GAP-0104 - M21 Charge Integrity Static Shell Implementation

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M21 Charge Integrity static shell implementation.

## Source artifacts reviewed
- `docs/spec-gaps/SPEC_GAP-0103-m21-charge-integrity-static-shell-readiness.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing or conflicting detail
Routes can be reviewed, but executable billing, coding, claim, and denial behavior is not specified.

## Why Codex cannot decide
The current source set does not authorize runtime side effects for this tranche.

## Safe implementation fallback
Add five M21 static route shells with source references and disabled actions.

## Decision options
1. Static route shell implementation.
2. API runtime stubs.
3. Product behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `apps/web` exposes M21 static shells for `M21-S01` through `M21-S05`; no product behavior is implemented.

