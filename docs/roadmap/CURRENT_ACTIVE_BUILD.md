# Current Active Build

Status: Review / M07 DB Persistence Decision + M04 Dev Workflow Route

## Active phase

Runtime Transition - Import-Only Synthetic Foundations and dev-only synthetic route review.

## Current default build unit

One explicit runtime-foundation checkpoint per review cycle.

## Current active task

M07 database-backed synthetic task-state persistence decision packet and M04 dev-only synthetic workflow-state route exposure.

## Current objective

Close the import-only event/workflow foundation checkpoint, preserve the synthetic UI/Figma baseline, choose the first database-backed synthetic persistence candidate, and expose one narrow dev-only synthetic workflow-state route without enabling production runtime behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done` in `docs/roadmap/BUILD_QUEUE.md` after PR #27 was confirmed green and merged.
- Import-only synthetic event/workflow foundation is marked `Done` in `docs/roadmap/BUILD_QUEUE.md` after local gates passed and PR #28 was opened for review.

This does not mean backend production runtime, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, database persistence, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `@aura/events` now includes an import-only synthetic event runtime foundation with a process-local in-memory store, deterministic reset/snapshot behavior, catalog-backed event-name validation, PHI-safe error labels, and canonical response envelopes.
- `@aura/workflows` is a new package for import-only synthetic M04 workflow/task state with process-local runs, tasks, owner labels, due-window labels, queue labels, event correlation labels, PHI-safe error labels, and canonical response envelopes.
- `docs/spec-gaps/SPEC_GAP-1131-import-only-synthetic-event-runtime-foundation.md` authorizes Option 1 for import-only synthetic event state only.
- `docs/spec-gaps/SPEC_GAP-1132-import-only-m04-synthetic-workflow-foundation.md` authorizes Option 1 for import-only synthetic M04 workflow state only.
- `docs/spec-gaps/SPEC_GAP-1133-m07-database-backed-synthetic-task-state-persistence-decision.md` selects M07 synthetic task state as the first database-backed synthetic persistence candidate, but keeps actual database persistence blocked.
- `docs/spec-gaps/SPEC_GAP-1134-m04-dev-only-synthetic-workflow-state-route-exposure.md` authorizes one explicit-start localhost-only dev route for M04 synthetic workflow-state review.
- `apps/api/src/m07-synthetic-task-state-db-persistence-decision.mjs` exports the M07 database persistence decision packet, acceptance criteria, and validation helper.
- `apps/api/src/m04-dev-synthetic-workflow-state-listener.mjs` exports the M04 dev-only synthetic workflow-state route descriptor, HTTP response builder, explicit-start listener factory, report, and validation helper.

## Explicitly not active

- production HTTP listeners;
- public API routes;
- API client transport;
- database writes;
- database reads;
- database clients;
- SQL migrations;
- durable event storage;
- event bus middleware;
- event producers;
- event consumers;
- dead-letter persistence;
- replay execution;
- workflow workers;
- queue runners;
- schedulers;
- workflow routing;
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

Stop for user review after the M07 database persistence decision packet and M04 dev-only workflow-state route reach green local gates and the build ledger/checklist evidence is updated.

Do not start actual database-backed synthetic task persistence, production API route exposure, event bus middleware, workflow workers, RBAC/audit enforcement, integration runtime, AI runtime, or production hardening until the user reviews this checkpoint and explicitly continues.
