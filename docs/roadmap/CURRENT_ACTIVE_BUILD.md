# Current Active Build

Status: Review / Runtime Transition Checkpoint 64

## Active phase

Runtime Transition - import-only synthetic event/workflow correlation preview, RBAC/audit predecision, dev-route metadata hardening, and next-20 review packaging.

## Current default build unit

One explicit runtime-foundation checkpoint per review cycle.

## Current active task

Build queue checkpoints 61-64:

- add an import-only event-to-workflow correlation preview over M04 event/workflow/task labels;
- decide prerequisites before visible role/audit scaffolding can become enforceable RBAC or persisted audit behavior;
- harden current dev-route RBAC/audit metadata evidence across M07 task-state, M04 workflow-state, and synthetic event runtime routes;
- reconcile the runtime transition review package and recommend the next 20 runtime tranches.

## Current objective

Close the current runtime-transition segment while preserving synthetic-only review boundaries. The output is metadata/report/test evidence only: no production listener, no public API route expansion, no live database access, no durable event store, no event bus, no replay execution, no workflow worker, no RBAC enforcement, no audit persistence, and no production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Checkpoints 45-60 are marked `Done`.
- Checkpoints 61-63 are marked `Done`.
- Checkpoint 64 is marked `Review`.
- Checkpoints 65-84 are recommended `Queued` items only.

This does not mean backend production runtime, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, production database persistence, production event readiness, production workflow readiness, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1152-event-to-workflow-correlation-preview.md` selects Option 1 for import-only M04 event/workflow/task correlation preview labels.
- `packages/workflows/src/index.mjs` exposes `previewM04SyntheticEventWorkflowCorrelation()`, `buildM04SyntheticEventWorkflowCorrelationPreviewReport()`, and `validateM04SyntheticEventWorkflowCorrelationPreview()`.
- `docs/spec-gaps/SPEC_GAP-1153-rbac-audit-runtime-predecision.md` selects Option 1 for metadata-only RBAC/audit runtime prerequisites before any enforcement or persistence.
- `apps/api/src/index.mjs` exposes `buildApiSyntheticRuntimeRbacAuditPredecisionReport()` and `validateApiSyntheticRuntimeRbacAuditPredecision()`.
- `docs/spec-gaps/SPEC_GAP-1154-dev-route-rbac-audit-metadata-hardening.md` selects Option 1 for cross-route metadata hardening over the current three synthetic dev routes.
- `apps/api/src/index.mjs` exposes `buildApiDevRouteRbacAuditMetadataHardeningReport()` and `validateApiDevRouteRbacAuditMetadataHardening()`.
- `docs/spec-gaps/SPEC_GAP-1155-runtime-transition-review-next-20-decision-pack.md` selects Option 1 for a recommendation-only checkpoint 65-84 decision pack.
- `apps/api/src/index.mjs` exposes `apiRuntimeTransitionNext20DecisionQueue`, `buildApiRuntimeTransitionNext20DecisionPackReport()`, and `validateApiRuntimeTransitionNext20DecisionPack()`.

## Explicitly not active

- production HTTP listeners;
- public API routes;
- production browser client transport;
- live database connections;
- external database access;
- SQL migrations;
- SQL statement execution;
- production database reads;
- production database writes;
- durable event storage;
- event bus middleware;
- real event producers;
- real event consumers;
- event subscriptions;
- dead-letter persistence;
- replay execution;
- workflow workers;
- queue runners;
- schedulers;
- workflow routing;
- event-driven workflow advancement;
- audit persistence;
- RBAC/ABAC enforcement;
- EHR/PM writeback;
- payer calls;
- external system calls;
- patient messaging;
- model gateway calls;
- Azure OpenAI calls;
- RAG retrieval;
- prompt execution;
- tool execution;
- agent runs;
- AI output generation;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions;
- infection-control room release;
- care-program activation;
- production behavior.

## Stop condition

Stop for user review after checkpoint 64 reaches green local gates and the build ledger/checklist evidence is updated.

Do not start checkpoint 65, database migration decisions, live database access, production API exposure, real event bus middleware, event producer/consumer wiring, durable event storage, dead-letter persistence, replay execution, workflow workers, RBAC/audit enforcement, integration runtime, AI runtime, or production hardening until the user reviews this checkpoint and explicitly continues.
