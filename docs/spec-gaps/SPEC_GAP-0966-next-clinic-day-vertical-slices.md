# SPEC_GAP-0966: Next Clinic-Day Vertical Slices

## Status

Resolved - Option 1 selected on 2026-05-26.

## Area / Module

- M11 AURA RevCycle
- M13 AURA QualityGuard
- M19 AURA Command Center

## Source Artifacts

- `AGENTS.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `apps/web/src/synthetic-clinic-day-readiness.mjs`
- `apps/web/src/revcycle-shells.mjs`
- `apps/web/src/qualityguard-shells.mjs`
- `apps/web/src/command-center-shells.mjs`
- `docs/generated/build-ledger.md`

## Missing Or Conflicting Detail

The source artifacts define the five routes for each module and the required safety boundaries, but they do not authorize live revenue-cycle behavior, payer calls, estimate/GFE calculation, payment collection, quality-measure evaluation, care-gap closure, flow optimization, delay prediction, staffing changes, autopilot execution, persistence, audit writes, APIs, events, workflow routing, writeback, patient communication, clinical decisions, billing/coding/claim actions, or product-runtime behavior.

## Why Codex Cannot Decide

These behaviors are revenue, clinical, quality, operational, and safety-sensitive. Implementing them would require explicit product, payer, billing, quality, RBAC, audit, integration, and healthcare-safety decisions that are not present in the approved scope.

## Safe Implementation Fallback

Implement product-facing, browser-visible synthetic vertical slices only:

- M11 RevCycle revenue readiness, estimate/GFE context, responsibility review, payment-plan boundary, and assistance routing labels.
- M13 QualityGuard care-gap readiness, measure context, exclusion review, and trend scaffolding labels.
- M19 Command Center clinic-day flow rollup, sequence pressure, staff load, bottleneck, and disabled autopilot labels.

All data remains fixture-safe and in-memory. Developer traceability remains available but secondary. High-risk actions remain disabled and non-executable.

## Decision Options

1. Build synthetic product vertical slices only, with local UI interaction and disabled high-risk controls.
2. Activate one live runtime area with explicit authorization and full safety controls.
3. Pause product UI work and return to static source-trace expansion.

## Recommended Option

Option 1.

## Resolution

Option 1 implemented. The next clinic-day continuation deepens M11, M13, and M19 with product-first synthetic vertical slices and side-effect-free validation. No live runtime behavior was activated.
