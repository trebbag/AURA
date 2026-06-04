# Current Active Build

Status: Review / Runtime Transition Checkpoint 72

## Active phase

Runtime Transition - M04 synthetic workflow DB adapter preview segment.

## Current default build unit

One explicit runtime-foundation checkpoint segment per review cycle.

## Current active task

Build queue checkpoints 70-72:

- decide schema usage, tenant labels, idempotency labels, audit boundary, rollback, and no-worker policy for M04 workflow/task persistence;
- decide that no SQL migration scaffold is added for M04 workflow/task source objects in this tranche;
- add import-only adapter preview evidence for DB-backed synthetic workflow/task state without executing SQL, opening a DB connection, routing workflows, starting workers, or enabling production behavior.

## Current objective

Close the M04 synthetic workflow DB adapter preview segment while preserving synthetic-only runtime boundaries. The output is decision/report/test evidence over existing source-backed M04 workflow/task labels and the process-local synthetic workflow database harness.

The current output does not implement live database access, SQL migrations, production API exposure, production browser client transport, RBAC enforcement, audit persistence, event behavior, workflow routing, workflow workers, queue runners, schedulers, writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Checkpoints 45-69 are marked `Done`.
- Checkpoints 70-71 are marked `Done`.
- Checkpoint 72 is marked `Review`.
- Checkpoints 73-84 remain `Queued`.

This does not mean backend production runtime, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, production database persistence, production event readiness, production workflow readiness, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1161-m04-workflow-db-schema-decision.md` selects Option 1 for using selected M04 workflow/task SQL objects as source-backed schema labels only.
- `docs/spec-gaps/SPEC_GAP-1162-m04-workflow-sql-migration-decision.md` selects Option 1 for no SQL migration or migration scaffold in this tranche.
- `docs/spec-gaps/SPEC_GAP-1163-m04-workflow-db-adapter-preview.md` selects Option 1 for import-only adapter preview evidence over the process-local synthetic workflow database harness.
- `packages/workflows/src/index.mjs` exposes `buildM04RuntimeTransitionCheckpoints70to72Report()` and `validateM04RuntimeTransitionCheckpoints70to72()`.

## Explicitly not active

- production HTTP listeners;
- public API routes;
- production browser client transport;
- browser network calls from M07 or M04 UI;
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

Stop for user review after checkpoint 72 reaches green local gates and the build ledger/checklist evidence is updated.

Do not start checkpoint 73, M04 dev route workflow DB-backed pilot work, event envelope DB schema decisions, live database access, production API exposure, real event bus middleware, event producer/consumer wiring, durable event storage, dead-letter persistence, replay execution, workflow workers, RBAC/audit enforcement, integration runtime, AI runtime, or production hardening until the user reviews this checkpoint and explicitly continues.
