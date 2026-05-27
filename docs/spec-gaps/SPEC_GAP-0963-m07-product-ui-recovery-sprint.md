# SPEC_GAP-0963: M07 Product UI Recovery Sprint

## Status

Resolved — Option 1 selected on 2026-05-25.

## Area / Module

- Module: M07 AURA PreVisit
- Screens:
  - M07-S01 Pre-Visit Command Center
  - M07-S02 Day-before scrub board
  - M07-S03 Huddle board
  - M07-S04 Readiness lock console
  - M07-S05 NP handoff builder

## Source Artifacts

- `AGENTS.md`
- `docs/generated/spec-index.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `docs/source/previsit-operating-system/advanced_np_clinic_previsit_operations.docx`
- `apps/web/src/previsit-shells.mjs`
- `apps/web/src/m07-synthetic-previsit-slice.mjs`

## Missing Or Conflicting Detail

The source-trace static shell scaffold is useful for dev-mode traceability, but it is not the intended AURA ClinicOS product UI. The current M07 route contract is source-backed, but the implementation needs a higher-fidelity synthetic product surface for the first vertical slice without activating runtime behavior.

## Why Codex Cannot Decide Beyond This

The repository does not yet authorize live PreVisit persistence, API calls, EHR/PM writeback, event emission, RBAC enforcement, audit persistence, patient messaging, AI generation, clinical finalization, billing/coding finalization, or infection-control automation. Implementing those would require separate runtime and safety decisions.

## Safe Implementation Fallback

Use a synthetic, browser-visible M07 product UI recovery surface only:

- render fixture-safe synthetic patient cards for the reference clinic model;
- show readiness colors, score breakdowns, open tasks, owners, due times, source status, payer/auth/estimate labels, quality gaps, medication issue labels, records status, care-management labels, infection/rooming caveats, huddle exceptions, and draft NP handoff previews;
- move route/source/spec traceability into a developer drawer;
- keep all high-risk product controls disabled;
- add smoke and visual-regression-style structural checks proving product UI markers render before developer traceability.

## Decision Options

1. Product UI recovery sprint with synthetic data only and no runtime side effects.
2. Continue expanding generic source-trace shells.
3. Activate live M07 workflow behavior with APIs, persistence, audit, RBAC, events, and writeback.

## Recommended Option

Option 1.

## Resolution

Option 1 implemented. M07 now presents a product-realistic synthetic PreVisit workbench across the five existing routes. Developer traceability remains available in a drawer/footer pattern and does not dominate the main UI.

Runtime side effects remain disabled: no API calls, event emission, database access, audit persistence, RBAC enforcement, workflow routing, EHR/PM writeback, patient messaging, AI execution, clinical finalization, billing/coding/claim actions, or infection-control automation.
