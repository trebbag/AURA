# SPEC_GAP-0033 — PreVisit build-order screen names do not map cleanly to frontend route catalog

## Status
Resolved

## Area / module
M07 — AURA PreVisit

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-order.md`
- `docs/generated/build-ledger.md`
- `docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing, ambiguous, or conflicting instruction
The first-build order names the M07 vertical slice screens as Schedule Readiness Board, Visit Readiness Detail, Role-Based Work Queue, Morning Huddle Board, and NP Handoff Viewer.

The authoritative frontend screen catalog and route map expose these M07 screen IDs and routes instead:

- `M07-S01` — Pre-Visit Command Center — `/app/m07/pre-visit-command-center`
- `M07-S02` — Day-before scrub board — `/app/m07/day-before-scrub-board`
- `M07-S03` — Huddle board — `/app/m07/huddle-board`
- `M07-S04` — Readiness lock console — `/app/m07/readiness-lock-console`
- `M07-S05` — NP handoff builder — `/app/m07/np-handoff-builder`

The QA controlled specification also contains separate generic screen sections for Pre-Visit Command Center and Schedule Readiness Board using different routes such as `/app/pre_visit_command_center` and `/app/schedule_readiness_board`.

## Why Codex cannot decide
Codex cannot safely infer whether the build-order screen names are intended aliases for the frontend catalog screens, additional future screens, older screen names, or cross-module surfaces. Mapping them incorrectly could create routes, screen IDs, permissions, tests, or acceptance claims that do not match the source-of-truth route catalog.

## Safety/compliance/product impact
An incorrect mapping could make a product screen appear implemented when its source-traceable route, permissions, UI state behavior, audit hooks, or workflow boundaries are not actually specified. For healthcare workflow, billing, infection-control, supervision, and patient-data surfaces, that would blur review boundaries and weaken traceability.

## Safe implementation fallback
Use the frontend screen catalog and route map as the executable runtime route source for now. Deepen only the existing `M07-S01` through `M07-S05` static runtime shells and keep all product behavior disabled. Do not create additional Schedule Readiness Board, Visit Readiness Detail, Role-Based Work Queue, Morning Huddle Board, or NP Handoff Viewer routes until the mapping is resolved.

## Decision options
1. Treat the build-order screen names as aliases and map them to existing M07 frontend screen IDs with an explicit alias table.
2. Add the build-order screen names as additional frontend catalog entries with new screen IDs, routes, RBAC rows, tests, and acceptance criteria.
3. Update the build order to use the existing frontend catalog names and routes.

## Recommended option
Option 3. Keep the executable build order aligned to the existing frontend catalog and route map, then add aliases only if product/design review explicitly requires them.

## Resolution
Option 3 accepted by user. The executable build order now uses the source-cataloged M07 frontend screen IDs and routes:

- `M07-S01` — Pre-Visit Command Center — `/app/m07/pre-visit-command-center`
- `M07-S02` — Day-before scrub board — `/app/m07/day-before-scrub-board`
- `M07-S03` — Huddle board — `/app/m07/huddle-board`
- `M07-S04` — Readiness lock console — `/app/m07/readiness-lock-console`
- `M07-S05` — NP handoff builder — `/app/m07/np-handoff-builder`

The older build-order labels remain historical/product-intent language only unless a future source-of-truth update adds explicit aliases, screen IDs, routes, RBAC rows, tests, and acceptance criteria.
