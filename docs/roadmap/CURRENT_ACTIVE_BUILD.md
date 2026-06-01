# Current Active Build

Status: Review / Level 3 Module-Family Visual QA

## Active phase

Commercial Readiness Level 3 - Design System and Frontend Hardening.

## Current default build unit

One full module or one explicit rebaseline checkpoint per review cycle.

## Current active task

Level 3 module-family visual QA and route-navigation primitive extraction checkpoint.

## Current objective

Review representative responsive screenshots by module family, capture concrete visual QA findings, extract the repeated route-tab pattern into a shared design-system primitive, and update Figma/module-family review guidance without enabling runtime behavior.

## Completed synthetic module baseline

All 36 AURA ClinicOS modules are marked `Done` in `docs/roadmap/BUILD_QUEUE.md` and `docs/roadmap/MODULE_COMPLETION_MATRIX.md` for synthetic product UI / Figma baseline evidence.

The completed baseline means each module has source-backed routes, a product-first client surface, synthetic state or fixtures where useful, secondary developer traceability, disabled runtime boundaries, smoke coverage, and ledger evidence.

This does not mean backend runtime, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, production readiness, or pilot readiness is complete.

## Module-family visual QA outputs

- `docs/design/LEVEL_3_MODULE_FAMILY_VISUAL_QA.md` records representative family findings across clinic backbone, revenue/quality/care/safety, patient/operations, platform/governance, and data/integration/intelligence/AI surfaces.
- `docs/design/figma/FIGMA_MODULE_FAMILY_REVIEW_NOTES.md` gives Figma family-grouping guidance and visual risks to inspect.
- `apps/web/src/product-ui/module-route-nav.js` extracts the shared route-tab pattern into a `ModuleRouteNav` primitive.
- `tools/visual-review/level3-module-family-visual-qa-audit.mjs` verifies the family QA docs, primitive marker, queue state, and runtime-disabled language.

## Next queued lane

No runtime lane is active.

After review, the next safe non-runtime Level 3 work is either deeper extraction of repeated evidence/metric panels, focused module-family visual polish based on human screenshot review, or PR merge/package cleanup. Demo backend readiness remains a later explicit decision.

## Forbidden runtime actions remain blocked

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

## Stop condition

Stop for user review after the Level 3 module-family visual QA checkpoint. Do not start demo backend readiness, M23 AI runtime, backend persistence, API wiring, event runtime, database work, model integration, RAG retrieval, tool execution, audit persistence, or any runtime phase until the user reviews this checkpoint and explicitly continues.
