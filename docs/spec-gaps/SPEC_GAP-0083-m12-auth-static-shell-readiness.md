# SPEC_GAP-0083 - M12 Auth Static Shell Readiness

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M12 Auth static shell readiness.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0074-next-static-shell-expansion-readiness.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing or conflicting detail
Executable payer-rule evaluation, prior authorization submission, referral routing, medical-necessity checking, payer decisions, denial prevention, and billing behavior are not authorized for this tranche.

## Why Codex cannot decide
Those behaviors require source-backed payer rules, medical-necessity safety, RBAC, audit, idempotency, workflow, payer integration, and human-review rules.

## Safe implementation fallback
Implement M12 as static source-detail route shells only.

## Decision options
1. Static source-detail shell only.
2. Disabled API handler scaffolds.
3. Executable payer/auth behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. M12 Auth may expose static shell metadata only; payer calls, authorization submission, medical-necessity decisions, denial behavior, API calls, events, audit persistence, workflow routing, writeback, billing behavior, and product behavior remain disabled.

