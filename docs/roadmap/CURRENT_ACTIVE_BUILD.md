# Current Active Build

Status: Review / Runtime Transition Checkpoint 69

## Active phase

Runtime Transition - M07 synthetic task DB-backed review segment.

## Current default build unit

One explicit runtime-foundation checkpoint segment per review cycle.

## Current active task

Build queue checkpoints 65-69:

- decide source schema usage, tenant/site labels, idempotency labels, audit boundary, rollback, and migration boundaries for `aura.m07_visit_prep_task`;
- decide that no SQL migration scaffold is added in this tranche;
- add import-only adapter integration preview evidence without SQL execution or live database connections;
- preserve the explicit-start localhost-only M07 synthetic task-state DB route as the dev pilot over process-local synthetic state;
- add browser-visible dev review path evidence while keeping local synthetic UI state as the default and browser transport unconfigured.

## Current objective

Close the M07 synthetic task-state DB-backed review segment while preserving synthetic-only runtime boundaries. The output is decision/report/test evidence over existing source-backed M07 task-state labels and the process-local synthetic database harness.

The current output does not implement live database access, SQL migrations, production API exposure, production browser client transport, RBAC enforcement, audit persistence, event behavior, workflow routing, writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Checkpoints 45-64 are marked `Done`.
- Checkpoints 65-68 are marked `Done`.
- Checkpoint 69 is marked `Review`.
- Checkpoints 70-84 remain `Queued`.

This does not mean backend production runtime, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, production database persistence, production event readiness, production workflow readiness, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1156-m07-synthetic-task-db-schema-decision.md` selects Option 1 for using `aura.m07_visit_prep_task` as a source-backed schema label only.
- `docs/spec-gaps/SPEC_GAP-1157-m07-synthetic-task-sql-migration-decision.md` selects Option 1 for no SQL migration or migration scaffold in this tranche.
- `docs/spec-gaps/SPEC_GAP-1158-m07-db-adapter-integration-preview.md` selects Option 1 for import-only adapter preview evidence over the process-local synthetic harness.
- `docs/spec-gaps/SPEC_GAP-1159-m07-dev-route-db-backed-synthetic-persistence-pilot.md` selects Option 1 for the existing explicit-start localhost-only dev route as the synthetic DB-backed review pilot.
- `docs/spec-gaps/SPEC_GAP-1160-m07-browser-dev-runtime-db-backed-review-path.md` selects Option 1 for browser-visible review metadata and request previews only.
- `apps/api/src/m07-runtime-transition-checkpoints-65-69.mjs` exposes `buildM07RuntimeTransitionCheckpoints65to69Report()` and `validateM07RuntimeTransitionCheckpoints65to69()`.
- `apps/web/src/m07-dev-runtime-bridge.mjs` exposes `buildM07BrowserDbBackedReviewPathReport()` and `validateM07BrowserDbBackedReviewPath()`.

## Explicitly not active

- production HTTP listeners;
- public API routes;
- production browser client transport;
- browser network calls from M07 UI;
- live database connections;
- external database access;
- SQL migrations;
- SQL statement generation;
- SQL statement execution;
- production database reads;
- production database writes;
- durable database persistence;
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

Stop for user review after checkpoint 69 reaches green local gates and the build ledger/checklist evidence is updated.

Do not start checkpoint 70, M04 workflow DB schema decisions, live database access, production API exposure, real event bus middleware, event producer/consumer wiring, durable event storage, dead-letter persistence, replay execution, workflow workers, RBAC/audit enforcement, integration runtime, AI runtime, or production hardening until the user reviews this checkpoint and explicitly continues.
