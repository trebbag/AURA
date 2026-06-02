# Level 3 Responsive Screenshot Matrix

Status: Review checkpoint

## Purpose

This checkpoint defines the representative screenshot and visual-review matrix for the completed AURA ClinicOS synthetic product UI baseline.

It is a design-system/frontend review artifact. It does not capture live production screenshots, does not authorize runtime behavior, and does not imply clinical, billing, integration, AI, or production readiness.

## Viewports

The representative visual review uses these viewport targets:

| Viewport | Size | Review intent |
|---|---:|---|
| Desktop | 1440 x 1000 | Full operational workbench density, route tabs, metrics, cards, side panels, and developer traceability below primary product content. |
| Tablet | 1024 x 900 | Medium-width wrapping, readable cards, stable route navigation, no horizontal body overflow. |
| Mobile | 390 x 844 | Single-column product flow, scrollable route tabs, readable chips/buttons, visible focus targets, developer traceability secondary. |

## Representative Route Policy

The matrix uses one source-backed route per module, usually the first screen for that module. This keeps the checkpoint reviewable while covering all 36 product modules.

Each representative route must show:

- product content before source traceability;
- `AuraProductShell` or module product shell markers;
- synthetic product UI state only;
- disabled runtime boundaries;
- no PHI-like identifiers;
- no API/event/database/writeback/AI/patient-message behavior;
- responsive behavior that does not rely on viewport-scaled text;
- keyboard focus affordance through shared focus styling;
- source traceability in a drawer, footer, or secondary panel.

## Screenshot Target Paths

When actual screenshots are captured, store them under ignored local session output:

`.codex-session/screenshots/level3-responsive-matrix/{moduleId}/{viewport}.png`

This checkpoint defines and validates the matrix targets. Actual screenshot files are intentionally not committed.

## Acceptance Criteria

- All 36 modules have one representative route in `docs/design/figma/FIGMA_RESPONSIVE_ROUTE_MATRIX.csv`.
- Each route exists in the source-backed v6.1 frontend route map.
- Each module has desktop, tablet, and mobile review targets.
- The matrix keeps source traceability secondary.
- Runtime behavior remains disabled and unimplemented.

## Runtime Boundary

This checkpoint does not enable:

- API calls;
- model gateway calls;
- Azure OpenAI calls;
- RAG retrieval;
- prompt execution;
- tool execution;
- agent runs;
- AI output generation;
- event emission;
- event consumption;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- patient messaging;
- payer calls;
- live RTLS;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions;
- infection-control room release;
- care-program activation;
- production behavior.

## Next Safe Work

After review, the next safe non-runtime Level 3 work is to run the local app, capture the matrix screenshots, and inspect the screenshot set for first-viewport product clarity, responsive overflow, button/chip text fit, source-trace secondary placement, and disabled-runtime controls.
