# Current Active Build

Status: Review / Runtime Transition Checkpoints 77-81

## Active phase

Runtime Transition - event dead-letter, replay, event-workflow correlation, and workflow-worker activation decisions.

## Current default build unit

One explicit runtime-foundation checkpoint segment per review cycle.

## Current active task

Build queue checkpoints 77-81:

- decide event dead-letter persistence storage, redaction, audit, retention, and no-replay boundaries;
- decide event replay job schema source labels, operator authorization prerequisites, safety gates, and rollback prerequisites;
- harden import-only event replay preview evidence without replay execution;
- decide event-to-workflow correlation persistence, idempotency, audit, and no-advancement boundaries;
- decide prerequisites before any workflow worker, scheduler, queue runner, workflow routing, or event-driven advancement.

## Current objective

Close checkpoints 77-81 while preserving synthetic-only runtime boundaries. The output is review evidence only: source-backed decision packets, import-only report helpers, smoke coverage, and roadmap/ledger evidence.

The current output does not implement live database access, SQL migrations, production API exposure, production browser client transport, RBAC enforcement, audit persistence, event bus behavior, event producers, event consumers, dead-letter persistence, replay job persistence, replay execution, workflow routing, workflow workers, queue runners, schedulers, writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Checkpoints 45-76 are marked `Done`.
- Checkpoints 77-80 are marked `Done`.
- Checkpoint 81 is marked `Review`.
- Checkpoints 82-84 remain `Queued`.

This does not mean backend production runtime, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, production database persistence, production event readiness, production workflow readiness, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1168-event-dead-letter-persistence-decision.md` selects Option 1 for metadata-only dead-letter persistence decisions over `aura.m25_dead_letter_event`.
- `docs/spec-gaps/SPEC_GAP-1169-event-replay-job-schema-decision.md` selects Option 1 for metadata-only replay job schema decisions over `aura.m34_event_replay_job`.
- `docs/spec-gaps/SPEC_GAP-1170-event-replay-preview-hardening.md` selects Option 1 for import-only PHI-safe replay preview hardening.
- `docs/spec-gaps/SPEC_GAP-1171-event-workflow-correlation-persistence-decision.md` selects Option 1 for metadata-only event-workflow correlation persistence decisions.
- `docs/spec-gaps/SPEC_GAP-1172-workflow-worker-activation-decision.md` selects Option 1 for blocking workflow workers, queue runners, schedulers, routing, and event-driven advancement until future decisions.
- `apps/api/src/runtime-transition-checkpoints-77-81.mjs` exposes `buildRuntimeTransitionCheckpoints77to81Report()` and `validateRuntimeTransitionCheckpoints77to81()`.
- `packages/events/src/index.mjs` exposes event dead-letter persistence, replay job schema, and replay preview hardening report/validation helpers.
- `packages/workflows/src/index.mjs` exposes M04 event-workflow correlation persistence and worker activation report/validation helpers.

## Explicitly not active

- production HTTP listeners;
- public API routes;
- production browser client transport;
- browser network calls from product UI;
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
- replay job persistence;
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

Stop for user review after checkpoint 81 reaches green local gates and the build ledger/checklist evidence is updated.

Do not start checkpoint 82, RBAC enforcement implementation decisions, audit persistence implementation decisions, live database access, production API exposure, real event bus middleware, event producer/consumer wiring, durable event storage, dead-letter persistence, replay execution, workflow workers, RBAC/audit enforcement, integration runtime, AI runtime, or production hardening until the user reviews this checkpoint and explicitly continues.
