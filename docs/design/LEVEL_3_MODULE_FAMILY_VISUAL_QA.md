# Level 3 Module-Family Visual QA

Status: Review checkpoint

## Purpose

This checkpoint records focused visual QA across the local responsive screenshot matrix after the Level 3 screenshot capture.

It is a frontend/design artifact only. It does not authorize runtime behavior, backend persistence, API wiring, AI execution, clinical behavior, billing behavior, patient communication, payer calls, EHR/PM writeback, event emission, workflow routing, or production exposure.

## Evidence Reviewed

Local ignored screenshots:

`.codex-session/screenshots/level3-responsive-matrix/{moduleId}/{viewport}.png`

Representative samples inspected:

- M00 Admin Studio mobile.
- M03 Readiness Graph desktop.
- M07 PreVisit desktop and mobile.
- M11 RevCycle mobile.
- M14 InfectionShield mobile.
- M18 Patient Concierge mobile.
- M23 Copilot mobile.
- M25 Integrate desktop.
- M35 Security Operations desktop.

The artifact audit still covers all 108 screenshot files across 36 modules and 3 viewports.

## Module-Family Findings

| Family | Modules | Finding | Follow-up |
|---|---|---|---|
| Clinic backbone | M03, M04, M07, M08, M16, M17, M19 | Product-first screens render with workflow context, route navigation, summary metrics, selected-object context, and secondary traceability. | Continue family-level visual QA for dense boards and selected-detail placement. |
| Revenue, quality, care, safety | M11, M12, M13, M14, M15, M21, M33 | Mobile views preserve safety language and disabled-action boundaries without exposing runtime behavior. | Continue copy-density review for revenue/safety pages so disabled controls remain visible but not dominant. |
| Patient and operations | M02, M18, M20, M27, M35 | Mobile and desktop samples preserve synthetic status and operational context. | Review patient-facing language for tone and non-coercive phrasing before any patient-message runtime. |
| Platform and governance | M00, M01, M24, M28, M32, M34 | Product surfaces are reviewable and source traceability remains secondary. | Extract additional shared admin/governance table and evidence-panel patterns later. |
| Data, integration, intelligence, AI | M22, M23, M25, M26 | Screens communicate synthetic, no-runtime state for analytics, integration, and AI-sensitive surfaces. | Keep AI/model/RAG/tool execution blocked until explicit runtime authorization. |

## Concrete Fix Completed

The module-family review reinforced the route-tab pattern as a cross-module design-system primitive. A shared `ModuleRouteNav` primitive now exists at:

`apps/web/src/product-ui/module-route-nav.js`

The UI kit route uses this primitive so Figma/code mapping can review the route-tab behavior as a component rather than only a repeated class pattern.

## Remaining Visual QA Items

These are non-runtime frontend/design items:

- Inspect every module family in the screenshot set for first-viewport hierarchy.
- Decide whether long route-tab labels should use shorter product labels in Figma.
- Extract shared evidence panels and metric stacks if repeated patterns remain hard to maintain.
- Review patient-facing and revenue-facing copy for tone before any runtime-facing implementation.
- Continue to keep source traceability secondary to product task surfaces.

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
- clinical, billing, coding, claim, or order finalization;
- medical necessity decisions;
- infection-control room release;
- care-program activation;
- production behavior.
