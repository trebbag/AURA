# SPEC_GAP-0084 - M12 Auth Static Shell Implementation

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M12 Auth static shell implementation.

## Source artifacts reviewed
- `docs/spec-gaps/SPEC_GAP-0083-m12-auth-static-shell-readiness.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`

## Missing or conflicting detail
M12 route review is safe, but executable payer, prior-authorization, referral, medical-necessity, denial, and billing behavior is not yet specified.

## Why Codex cannot decide
The source set does not define executable payer integration, human review, audit, workflow, idempotency, or medical-necessity safety behavior for this tranche.

## Safe implementation fallback
Add five M12 static route shells with source references and disabled actions.

## Decision options
1. Static source-detail route shell implementation.
2. API runtime stubs.
3. Product behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `apps/web` exposes M12 static shells for `M12-S01` through `M12-S05`; no product behavior is implemented.

