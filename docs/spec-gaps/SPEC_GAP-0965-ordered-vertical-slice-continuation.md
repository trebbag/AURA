# SPEC_GAP-0965: Ordered Vertical Slice Continuation

## Status

Resolved - Option 1 selected on 2026-05-26.

## Area / Module

- M08 AURA FrontDesk
- M16 AURA Rooming
- M17 AURA NP Cockpit
- M04 AURA Work
- M03 AURA Readiness Graph

## Source Artifacts

- `AGENTS.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `apps/web/src/m07-synthetic-previsit-slice.mjs`
- `apps/web/src/m08-synthetic-frontdesk-slice.mjs`
- `apps/web/src/m16-m17-synthetic-workflows.mjs`
- `apps/web/src/m04-synthetic-work-slice.mjs`
- `apps/web/src/m03-readiness-graph-vertical-slice.mjs`
- `docs/generated/build-ledger.md`

## Missing Or Conflicting Detail

The source artifacts define the five routes for each module, required product domains, and safety boundaries, but they do not yet authorize live check-in, rooming completion, NP decision support, task/workflow execution, readiness scoring, persistence, audit writes, APIs, events, writeback, messaging, AI, clinical finalization, billing/coding actions, or infection-control automation.

## Why Codex Cannot Decide

Those behaviors are regulated and safety-sensitive. Implementing them would require explicit product, clinical, revenue-cycle, RBAC, audit, data, and integration decisions that are not present in the current approved scope.

## Safe Implementation Fallback

Implement product-facing, browser-visible synthetic vertical slices only:

- M08 FrontDesk arrival readiness.
- M16 Rooming synthetic workbench and handoff context.
- M17 NP Cockpit read-only workbench.
- M04 Work/task orchestration visibility.
- M03 Readiness Graph dependency spine.

All data remains fixture-safe and in-memory. Developer traceability remains available but secondary. High-risk actions remain disabled and non-executable.

## Decision Options

1. Build synthetic product vertical slices only, with local UI interaction and disabled high-risk controls.
2. Activate live runtime behavior for one module.
3. Pause product UI work and return to static source-trace expansion.

## Recommended Option

Option 1.

## Resolution

Option 1 implemented. The ordered continuation deepens M08 and M03 with module-specific product clients and validates M08, M16, M17, M04, and M03 as ordered synthetic vertical slices. No live runtime behavior was activated.
