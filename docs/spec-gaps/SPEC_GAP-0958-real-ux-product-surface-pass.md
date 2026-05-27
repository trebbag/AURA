# SPEC_GAP-0958 - Real UX Product Surface Pass

## Status
Resolved with Option 1.

## Area / Module
M07 PreVisit, M16 Rooming, and M17 NP Cockpit first synthetic clinic workflow.

## Source Artifacts
- `AGENTS.md`
- `docs/design-handoff/figma-prompt.md`
- `docs/design-handoff/screen-inventory.md`
- `apps/web/app/synthetic-clinic-workflow-rail.js`
- `apps/web/app/globals.css`

## Missing Or Conflicting Detail
The corrected first synthetic workflow still showed the full fifteen-route route grid too prominently on every screen. That improved traceability, but it continued to compete with the actual clinic workbench content and made the experience feel more like route inventory than user workflow.

## Why Codex Cannot Decide Product Behavior
The repository still does not authorize live workflow behavior, persistence, clinical actions, billing actions, or operational automation. The safe improvement is UX hierarchy only: navigation, layout, responsive presentation, and reduced scaffold language.

## Safe Implementation Fallback
Keep all fifteen existing routes and source traceability, but make the workflow rail compact:

- show the three clinic phases as the primary workflow indicator;
- keep the active route context visible;
- move the full fifteen-route inventory behind a disclosure control;
- preserve all route links, data attributes, disabled controls, and safety text;
- keep source trace and implementation controls secondary.

## Recommended Decision Options
1. Option 1: Improve UI hierarchy and product surface while preserving synthetic-only behavior.
2. Option 2: Add real workflow state, persistence, or runtime action behavior. This is blocked until future explicit SPEC_GAP authorization.

## Selected Option
Option 1.

## Implementation Boundary
This pass changes presentation only. It does not add persistence, live APIs, auth/RBAC enforcement, audit persistence, event emission, workflow routing, writeback, patient messaging, AI behavior, clinical decisions, orders, billing/coding/claim actions, medical necessity determinations, infection-control automation, or product-readiness claims.
