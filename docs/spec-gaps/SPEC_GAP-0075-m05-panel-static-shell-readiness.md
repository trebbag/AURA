# SPEC_GAP-0075 - M05 Panel Static Shell Readiness

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M05 Panel static shell readiness.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0074-next-static-shell-expansion-readiness.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing or conflicting detail
Executable panel risk scoring, outreach campaign behavior, patient scheduling, and patient communication behavior are not authorized for this tranche.

## Why Codex cannot decide
Those behaviors require source-backed RBAC, audit, consent, communication, workflow, event, API, and healthcare safety rules.

## Safe implementation fallback
Implement M05 as static source-detail route shells only.

## Decision options
1. Static source-detail shell only.
2. Implement disabled API handlers.
3. Implement executable panel/outreach behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. M05 Panel may expose static shell metadata for source review only; risk scoring, outreach, scheduling, messaging, API calls, events, audit persistence, workflow routing, writeback, and product behavior remain disabled.

