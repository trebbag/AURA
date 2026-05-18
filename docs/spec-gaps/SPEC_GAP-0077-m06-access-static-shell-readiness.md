# SPEC_GAP-0077 - M06 Access Static Shell Readiness

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M06 Access static shell readiness.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0074-next-static-shell-expansion-readiness.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing or conflicting detail
Executable scheduling, classification, slot reservation, appointment booking, and patient access behavior is not authorized for this tranche.

## Why Codex cannot decide
Those behaviors require source-backed scheduling rules, RBAC, audit, patient communication, workflow, idempotency, and safety tests.

## Safe implementation fallback
Implement M06 as static source-detail route shells only.

## Decision options
1. Static source-detail shell only.
2. Disabled API handler scaffolds.
3. Executable scheduling behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. M06 Access may expose static shell metadata only; classification, simulation, reservation, booking, patient communication, API calls, events, audit persistence, workflow routing, writeback, and product behavior remain disabled.

