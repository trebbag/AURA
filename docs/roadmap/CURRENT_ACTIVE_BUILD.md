# Current Active Build

Status: Review / M04 Workflow DB Harness + Synthetic Event Persistence and Correlation Decisions

## Active phase

Runtime Transition - synthetic database harness, dev-only API hardening, and event/workflow decision evidence.

## Current default build unit

One explicit runtime-foundation checkpoint per review cycle.

## Current active task

Build queue checkpoints 52-60:

- decide the M04 synthetic workflow/task persistence boundary;
- add a process-local M04 synthetic workflow/task database harness;
- harden the existing localhost-only M04 synthetic workflow-state route;
- harden synthetic event catalog enforcement;
- decide the synthetic event-envelope persistence boundary;
- add a process-local synthetic event-envelope database harness;
- decide dead-letter and replay boundaries;
- add an import-only dead-letter/replay preview;
- decide event-to-workflow correlation labels without event consumption, event emission, or workflow advancement.

## Current objective

Move the runtime foundation one layer deeper while preserving synthetic-only review boundaries: process-local database harnesses and decision/report helpers only, with no live database access, no public API route expansion, no event bus, no durable event store, no replay execution, no workflow workers, and no production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Checkpoints 45-51 are marked `Done`.
- Checkpoints 52-59 are marked `Done`.
- Checkpoint 60 is marked `Review`.

This does not mean backend production runtime, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, production database persistence, production event readiness, production workflow readiness, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1143-m04-synthetic-workflow-task-persistence-decision.md` selects Option 1 for an M04 workflow/task persistence decision packet only.
- `packages/workflows/src/index.mjs` exposes the M04 synthetic workflow/task persistence decision report and validation helper.
- `docs/spec-gaps/SPEC_GAP-1144-m04-synthetic-workflow-db-harness.md` selects Option 1 for a process-local M04 synthetic database harness.
- `packages/workflows/src/index.mjs` exposes the M04 synthetic workflow database repository, handler, reset helper, rollback probe, report, and validator.
- `docs/spec-gaps/SPEC_GAP-1145-m04-dev-only-workflow-api-hardening.md` records the localhost-only M04 dev workflow API hardening boundary.
- `apps/api/src/m04-dev-synthetic-workflow-state-listener.mjs` now exposes a dedicated hardening policy/report/validator proving canonical envelopes, PHI-safe failures, disabled actions, and no production exposure.
- `docs/spec-gaps/SPEC_GAP-1146-event-runtime-catalog-enforcement-hardening.md` records the event catalog enforcement hardening boundary.
- `packages/events/src/index.mjs` exposes event catalog enforcement policy/report/validation for the 211 source-backed event names, legacy-alias rejection, and unknown-event safe failures.
- `docs/spec-gaps/SPEC_GAP-1147-synthetic-event-envelope-persistence-decision.md` selects Option 1 for a synthetic event-envelope persistence decision packet only.
- `docs/spec-gaps/SPEC_GAP-1148-synthetic-event-db-harness.md` selects Option 1 for a process-local synthetic event-envelope database harness.
- `packages/events/src/index.mjs` exposes the synthetic event-envelope database repository, handler, reset helper, rollback probe, report, and validator.
- `docs/spec-gaps/SPEC_GAP-1149-event-dead-letter-replay-decision-packet.md` records a metadata-only dead-letter/replay decision packet.
- `docs/spec-gaps/SPEC_GAP-1150-import-only-dead-letter-replay-preview.md` records an import-only dead-letter/replay preview helper with no replay execution.
- `docs/spec-gaps/SPEC_GAP-1151-event-to-workflow-correlation-decision.md` records event-to-workflow correlation labels only, with no emission, consumption, or workflow advancement.
- `apps/api/src/index.mjs`, `apps/api/src/index.d.ts`, and `apps/api/src/api-stubs-smoke.mjs` aggregate and test the checkpoint 52-60 evidence.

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

Stop for user review after checkpoint 60 reaches green local gates and the build ledger/checklist evidence is updated.

Do not start checkpoint 61, event-to-workflow correlation preview implementation, production database persistence, production API exposure, real event bus middleware, event producer/consumer wiring, durable event storage, dead-letter persistence, replay execution, workflow workers, RBAC/audit enforcement, integration runtime, AI runtime, or production hardening until the user reviews this checkpoint and explicitly continues.
