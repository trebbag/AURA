# SPEC_GAP-0074 - Next Static Shell Expansion Readiness

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
Future static shell tranche selection for M05, M06, M09, M10, and M12.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/build-order.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`

## Missing or conflicting detail
The next static-shell expansion needs a source-traceable tranche selection before routes or screens are created.

## Why Codex cannot decide
Implementing shells without a tranche decision could skip module sequencing or imply behavior beyond static source-detail shells.

## Safe implementation fallback
Record the next static-shell tranche readiness only and implement no routes or screens in this task.

## Decision options
1. Metadata-only next static-shell tranche selection.
2. Implement selected static shells.
3. Implement executable module behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `nextStaticShellExpansionReadiness` selects M05, M06, M09, M10, and M12 for a future static-shell tranche, with no route, screen, API, RBAC, audit, workflow, persistence, writeback, or product behavior implemented now.
