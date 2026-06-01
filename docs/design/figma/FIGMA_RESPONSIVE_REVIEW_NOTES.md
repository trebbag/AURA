# Figma Responsive Review Notes

Status: Active Level 3 handoff update

## Scope

These notes extend the Figma baseline with responsive review guidance from the first 36-module screenshot matrix.

The reviewed product surface remains synthetic UI only. Figma should not infer backend runtime, AI runtime, clinical decisions, billing behavior, payer behavior, patient communication, workflow routing, audit persistence, database persistence, EHR/PM writeback, or production readiness from these screens.

## Frame Targets

Use these frame targets for each representative module route:

| Frame | Size | Use |
|---|---:|---|
| Desktop | `1440 x 1000` | Dense operating workbench view with route tabs, cards, metrics, panels, and secondary traceability. |
| Tablet | `1024 x 900` | Medium layout review for wrapping, card density, and route navigation stability. |
| Mobile | `390 x 844` | Single-column task flow, horizontal route tabs, readable chips/buttons, and secondary traceability. |

## Component Expectations

Figma components should map to these code markers:

- `AuraAppShell`: `data-design-component="AuraProductShell"`
- `TopContextBar`: `data-design-component="TopContextBar"`
- `ModuleRouteNav`: `.aura-module-route-nav`
- `StatusChip`: `data-design-component="StatusChip"`
- `ReadinessBadge`: `data-design-component="ReadinessBadge"`
- `PatientVisitCard`: `data-design-component="PatientVisitCard"`
- `TaskDrawer`: `data-design-component="TaskDrawer"`
- `ReadinessBreakdown`: `data-design-component="ReadinessBreakdown"`
- `HuddleIssueCard`: `data-design-component="HuddleIssueCard"`
- `HandoffPreviewPanel`: `data-design-component="HandoffPreviewPanel"`
- `SourceTraceDrawer`: `data-design-component="DevTraceDrawer"`

## Responsive Rules To Preserve

- Main content must appear before developer traceability.
- Top context labels may wrap on mobile.
- Module route tabs may scroll horizontally on mobile.
- Route tabs must keep at least a 44px target height.
- Chips and readiness badges must wrap text instead of creating body-level horizontal overflow.
- Hero headings must be stable text, not viewport-scaled typography.
- Cards should collapse to single-column stacks at mobile width.
- Disabled runtime controls must remain visible but should not dominate the first viewport.

## Visual Review Finding

The first screenshot pass found mobile horizontal overflow risk in topbar context and module route tabs. The shared shell/CSS now constrains page-level overflow while preserving mobile horizontal route-tab scrolling.

Design review should continue to inspect:

- mobile route-tab discoverability;
- dense card readability;
- status-chip text fit;
- secondary source-trace placement;
- disabled-action clarity;
- visual distinction between synthetic UI state and real runtime behavior.

## Safety Boundary

Figma must not decide:

- auth/RBAC enforcement;
- database shape;
- server-side validation;
- audit persistence;
- workflow/event behavior;
- AI/model/prompt/tool behavior;
- EHR/PM writeback;
- payer calls;
- patient messaging;
- production deployment or monitoring;
- clinical, billing, coding, claim, order, medical-necessity, or infection-control finalization.
