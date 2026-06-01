# Figma Module-Family Review Notes

Status: Active Level 3 handoff update

## Scope

These notes group the 36-module synthetic UI baseline into review families for Figma and product design. They are meant to guide visual polish, not runtime behavior.

## Review Families

| Family | Modules | Figma review focus |
|---|---|---|
| Clinic backbone | M03, M04, M07, M08, M16, M17, M19 | Readiness spine, previsit-to-rooming continuity, selected-patient context, owner/due-window visibility, huddle and handoff surfaces. |
| Revenue, quality, care, safety | M11, M12, M13, M14, M15, M21, M33 | High-risk copy tone, disabled billing/safety controls, review-only labels, non-coercive revenue language, no autonomous safety behavior. |
| Patient and operations | M02, M18, M20, M27, M35 | Operational clarity, patient-facing boundaries, no live RTLS/device/message/security execution, continuity and downtime language. |
| Platform and governance | M00, M01, M24, M28, M32, M34 | Admin/governance density, evidence panels, current-route clarity, no real auth/RBAC/security/model approval behavior. |
| Data, integration, intelligence, AI | M22, M23, M25, M26 | Analytics, integration, model, RAG, and data surfaces must remain visibly synthetic and review-only. |

## Component Extraction Notes

`ModuleRouteNav` is now an explicit primitive:

- Source: `apps/web/src/product-ui/module-route-nav.js`
- Marker: `data-design-component="ModuleRouteNav"`
- Behavior: current-route tab state, mobile horizontal scrolling, 44px target height, bounded text wrapping.

Figma should model `ModuleRouteNav` as a global component with:

- active route;
- inactive route;
- hover/focus;
- horizontal-scroll mobile;
- long-label wrapping;
- disabled/future route if needed later.

## Design Risks To Inspect

- Some mobile first viewports are dense by design; inspect whether the first actionable object appears soon enough after context.
- Long route labels are source-backed, but final product copy may need shorter display labels.
- Developer traceability must remain secondary and should not become a first-viewport card.
- AI, revenue, infection-control, patient-message, and integration screens need stronger visual distinction between review-only state and executable runtime when runtime phases begin later.

## Safety Boundary

Figma must not decide or imply:

- API behavior;
- database persistence;
- audit persistence;
- auth/RBAC enforcement;
- workflow routing;
- events;
- AI/model/RAG/tool execution;
- EHR/PM writeback;
- payer calls;
- live RTLS/device ingestion;
- patient messaging;
- clinical, billing, coding, claim, order, medical-necessity, infection-control, care-program, pilot, or production behavior.
