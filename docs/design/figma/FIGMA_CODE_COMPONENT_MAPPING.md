# Figma Code Component Mapping

Status: Active Level 3 mapping draft

This file maps AURA ClinicOS Figma baseline components to current source files and stable review markers. It is a design-system/frontend artifact only; it does not authorize runtime behavior.

| Figma component | Source file | Runtime marker | Current maturity | Notes |
|---|---|---|---|---|
| AuraAppShell | `apps/web/src/product-ui/aura-product-shell.js` | `data-design-component="AuraProductShell"` | Level 3 marker added | Shared shell for product-first synthetic surfaces. |
| TopContextBar | `apps/web/src/product-ui/aura-product-shell.js` | `data-design-component="TopContextBar"` | Level 3 marker added | Header/context area inside the product shell. |
| ModuleRouteNav | `apps/web/src/product-ui/module-route-nav.js` | `data-design-component="ModuleRouteNav"` | Level 3 primitive extracted | Cross-module route tabs with current-route state and mobile horizontal scrolling. |
| StatusChip | `apps/web/src/product-ui/status-chip.js` | `data-design-component="StatusChip"` | Level 3 marker added | Uses `data-tone` for neutral, green, yellow, red, and blue variants. |
| ReadinessBadge | `apps/web/src/product-ui/readiness-badge.js` | `data-design-component="ReadinessBadge"` | Level 3 marker added | Always includes a text label and accessible readiness label. |
| PatientVisitCard | `apps/web/src/product-ui/patient-visit-card.js` | `data-design-component="PatientVisitCard"` | Level 3 marker added | Synthetic visit selection card; no real PHI or patient-like identifiers. |
| TaskDrawer | `apps/web/src/product-ui/task-drawer.js` | `data-design-component="TaskDrawer"` | Level 3 marker added | Existing task drawer remains synthetic/local only. |
| ReadinessBreakdown | `apps/web/src/product-ui/readiness-breakdown.js` | `data-design-component="ReadinessBreakdown"` | Level 3 marker added | Existing readiness breakdown remains source-safe and synthetic. |
| HuddleIssueCard | `apps/web/src/product-ui/huddle-issue-card.js` | `data-design-component="HuddleIssueCard"` | Level 3 marker added | Existing huddle issue card remains local/synthetic only. |
| HandoffPreviewPanel | `apps/web/src/product-ui/handoff-preview.js` | `data-design-component="HandoffPreviewPanel"` | Level 3 marker added | Existing handoff preview is draft-only and non-executable. |
| SourceTraceDrawer | `apps/web/src/product-ui/dev-trace-drawer.js` | `data-design-component="DevTraceDrawer"` | Level 3 marker added | Secondary developer traceability; not primary UI. |

## Responsive Containment Notes

The Level 3 responsive screenshot review hardened the shared product shell and route navigation so Figma frames can expect:

- `AuraAppShell` uses `data-responsive-review-surface="true"`.
- `TopContextBar` uses `data-responsive-container="true"`.
- `ModuleRouteNav` behavior is implemented through `apps/web/src/product-ui/module-route-nav.js` and the shared `.aura-module-route-nav` class with mobile horizontal scrolling, 44px minimum targets, wrapped tab text, and body-level horizontal overflow containment.
- Shared chips and readiness badges wrap text instead of forcing page-level horizontal overflow.

## Token Source

Use `docs/design/figma/FIGMA_DESIGN_TOKENS.json` as the design baseline and `apps/web/app/globals.css` as the current code token implementation.

The current code token names use the `--aura-*` prefix and remain draft implementation anchors, not final brand approval.

## Boundary

Figma component mapping must not decide or imply:

- API behavior;
- database shape;
- auth/RBAC enforcement;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- payer calls;
- AI execution;
- patient messages;
- clinical, billing, coding, claim, order, medical-necessity, infection-control, pilot, or production behavior.
