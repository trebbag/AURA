# SPEC_GAP-0097 - M18 Patient Concierge Static Shell Readiness

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M18 Patient Concierge static shell readiness.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing or conflicting detail
Executable patient messaging, SMS/web campaigns, reply processing, digital forms, wayfinding, wait-time updates, and financial messaging are not authorized for this tranche.

## Why Codex cannot decide
Those behaviors require consent, privacy, patient communication, financial-message safety, RBAC/ABAC, audit, idempotency, and workflow rules.

## Safe implementation fallback
Implement static source-detail route shells only.

## Decision options
1. Static source-detail shell only.
2. Disabled API handler scaffolds.
3. Executable patient communication behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. M18 may expose static shell metadata only; patient communications, financial messaging, API calls, events, audit persistence, workflow routing, writeback, and product behavior remain disabled.

