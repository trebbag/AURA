# SPEC_GAP-0103 - M21 Charge Integrity Static Shell Readiness

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M21 Charge Integrity static shell readiness.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing or conflicting detail
Executable claim readiness scoring, charge candidate creation, documentation holds, coding review, risk-adjustment evidence decisions, denial learning, and claim submission are not authorized for this tranche.

## Why Codex cannot decide
Those behaviors require revenue-compliance rules, human review, RBAC/ABAC, audit, payer/PM boundaries, idempotency, and billing safety tests.

## Safe implementation fallback
Implement static source-detail route shells only.

## Decision options
1. Static source-detail shell only.
2. Disabled API handler scaffolds.
3. Executable charge integrity behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. M21 may expose static shell metadata only; coding, charges, claims, risk adjustment, denial decisions, API calls, events, audit persistence, workflow routing, writeback, and product behavior remain disabled.

