# SPEC_GAP-0088 - Static Shell Accessibility Smoke Policy

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
Accessibility smoke coverage for M05, M06, M09, M10, and M12 static shells.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Component_Registry_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`

## Missing or conflicting detail
Full browser accessibility testing is outside this static metadata tranche, but route shells still need deterministic accessibility smoke checks.

## Why Codex cannot decide
Full user-flow accessibility requires product behavior and interactive state definitions not authorized here.

## Safe implementation fallback
Assert landmarks, aria labels, disabled controls, route identity, source IDs, and screen IDs in static smoke tests.

## Decision options
1. Deterministic accessibility smoke checks.
2. Full Playwright accessibility suite.
3. No accessibility coverage.

## Recommended option
Option 1.

## Resolution
Adopt option 1. Smoke tests assert source-trace labels, landmarks, disabled buttons, module IDs, screen IDs, and route identity without implementing product behavior.

