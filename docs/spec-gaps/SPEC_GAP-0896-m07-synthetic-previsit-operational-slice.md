# SPEC_GAP-0896 - M07 Synthetic PreVisit Operational Slice

## Status
Resolved with Option 1.

## Area / Module
M07 PreVisit / first meaningful synthetic operational workflow.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/design-handoff/product-brief.md`
- `docs/design-handoff/route-map.md`
- `docs/design-handoff/screen-inventory.md`
- `docs/design-handoff/data-contracts.md`
- `docs/design-handoff/component-needs.md`
- `docs/design-handoff/figma-prompt.md`
- `docs/design-handoff/backend-boundaries.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md`
- `apps/web/src/previsit-shells.mjs`

## Target
Allow the first browser-visible, meaningful M07 PreVisit workflow using local synthetic data only across the existing five M07 routes.

## Missing Or Conflicting Detail
The prior static-shell checkpoints intentionally blocked all product behavior. The repository now needs a bounded decision for whether M07 may show realistic synthetic workflow state, local filtering/selection, readiness labels, task ownership, huddle preparation, readiness-lock previews, and draft handoff sections without activating live clinical, billing, authorization, audit, event, database, writeback, AI, or integration behavior.

## Why Codex Cannot Decide
Moving from static shell metadata into workflow-like screens can be mistaken for product behavior if the boundary is not explicit. M07 touches clinical preparation, revenue preparation, quality, huddle, handoff, and readiness-lock concepts, so Codex cannot infer permission to implement executable clinical, billing, writeback, audit, messaging, workflow-routing, or AI behavior.

## Safe Implementation Fallback
Implement deterministic local synthetic UI state only. Use fixture-safe visit labels, role labels, readiness labels, source-reference labels, owner labels, blocker counts, and disabled-action labels. Keep all high-risk actions disabled and clearly marked as future/human-review-only. Do not create patient-like records, call APIs, persist state, enforce RBAC, write audit logs, emit events, route workflows, send messages, write back, or run AI.

## Recommended Decision Options
1. Option 1: Implement a local synthetic M07 PreVisit operational slice only, with browser-visible workflow state and all regulated/runtime behavior disabled.
2. Option 2: Keep M07 as source-traceable static shell metadata only. This preserves safety but does not advance meaningful product development.
3. Option 3: Implement live PreVisit workflow behavior, persistence, RBAC enforcement, audit logging, writeback, patient communication, clinical decisions, billing behavior, event routing, or AI handoff generation now. This is blocked pending later explicit SPEC_GAP decisions and healthcare-safety review.

## Selected Option
Option 1.

## Implementation Boundary
This tranche may add local synthetic workflow metadata, browser-visible synthetic workbench UI, local selection/filtering state, disabled action rails, source trace panels, draft-only handoff previews, smoke tests, and build-ledger evidence. It must not use real PHI, create patient-like records, call APIs, persist state, access databases, enforce authorization/RBAC/ABAC, create or persist audit records, emit or consume events, route workflows, send patient communications, perform EHR/PM writeback, make clinical decisions, perform billing/coding/claim actions, determine medical necessity, override infection-control rules, execute AI behavior, or claim product readiness.
