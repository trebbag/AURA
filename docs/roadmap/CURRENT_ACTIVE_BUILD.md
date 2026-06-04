# Current Active Build

Status: Review / Runtime Transition Checkpoints 73-76 + UI/UX Completeness Audit

## Active phase

Runtime Transition - explicit-start synthetic dev route pilots and event envelope persistence decisions.

## Current default build unit

One explicit runtime-foundation checkpoint segment per review cycle.

## Current active task

Build queue checkpoints 73-76 plus a repo-wide planned frontend UI/UX completeness audit:

- add a localhost-only, explicit-start M04 synthetic workflow DB-backed dev route pilot over process-local synthetic workflow state;
- decide event envelope DB schema labels, tenant labels, idempotency labels, audit boundary, rollback boundary, and no-event-bus policy;
- decide that no SQL migration scaffold is added for event envelope source objects in this tranche;
- add a localhost-only, explicit-start synthetic event DB-backed dev route pilot over process-local synthetic event envelope state;
- review the planned M00-M35 frontend UI/UX surface against source-backed route, screen, module, smoke, design-handoff, and safety evidence.

## Current objective

Close checkpoints 73-76 while preserving synthetic-only runtime boundaries, then document whether the planned frontend UI/UX elements are present in the repository. The output is review evidence over explicit-start localhost-only dev route pilots, event persistence decisions, and repo-wide frontend completeness evidence.

The current output does not implement live database access, SQL migrations, production API exposure, production browser client transport, RBAC enforcement, audit persistence, event bus behavior, event producers, event consumers, workflow routing, workflow workers, queue runners, schedulers, writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Checkpoints 45-72 are marked `Done`.
- Checkpoints 73-75 are marked `Done`.
- Checkpoint 76 is marked `Review`.
- Checkpoints 77-84 remain `Queued`.

This does not mean backend production runtime, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, production database persistence, production event readiness, production workflow readiness, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1164-m04-dev-route-workflow-db-backed-pilot.md` selects Option 1 for an explicit-start localhost-only M04 workflow DB-backed synthetic dev route over process-local state.
- `docs/spec-gaps/SPEC_GAP-1165-event-envelope-db-schema-decision.md` selects Option 1 for event envelope source object labels, tenant labels, idempotency labels, audit boundary, rollback boundary, and no-event-bus policy.
- `docs/spec-gaps/SPEC_GAP-1166-event-envelope-sql-migration-decision.md` selects Option 1 for no SQL migration file, no migration scaffold, no SQL generation, and no SQL execution in this tranche.
- `docs/spec-gaps/SPEC_GAP-1167-event-dev-route-db-backed-synthetic-pilot.md` selects Option 1 for an explicit-start localhost-only synthetic event DB-backed dev route over process-local state.
- `apps/api/src/runtime-transition-checkpoints-73-76.mjs` exposes `buildRuntimeTransitionCheckpoints73to76Report()` and `validateRuntimeTransitionCheckpoints73to76()`.
- `docs/design/FRONTEND_UI_UX_COMPLETENESS_AUDIT.md` records the repo-wide frontend UI/UX completeness audit.
- `apps/web/src/product-ui/frontend-ui-ux-completeness-audit-smoke.mjs` verifies planned route, screen, module, product client, synthetic state, smoke, design handoff, and no-runtime-side-effect evidence.

## Frontend UI/UX audit summary

The planned source-backed synthetic product UI baseline is present:

- 36 modules, M00-M35;
- 180 source-backed frontend routes;
- 180 source-backed frontend screens;
- five routes per module;
- 36 dynamic module route pages;
- 36 product-first module clients or vertical-slice clients;
- 36 module smoke tests;
- synthetic state/fixture stores for each module;
- Figma/design handoff artifacts and a design UI kit route;
- secondary developer traceability and disabled runtime boundaries.

Remaining frontend work is not missing planned source-backed screens. Remaining frontend work is design/review/runtime-dependent polish:

- human visual and Figma review;
- implementation of any accepted redesign from Figma;
- real auth/RBAC, audit, loading/error/offline, event, workflow, database, and integration states after those runtimes are explicitly authorized;
- deeper manual accessibility and visual-regression review after runtime-backed states exist.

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

Stop for user review after checkpoint 76 reaches green local gates and the build ledger/checklist/UI audit evidence is updated.

Do not start checkpoint 77, event dead-letter persistence decisions, event replay job schema decisions, live database access, production API exposure, real event bus middleware, event producer/consumer wiring, durable event storage, dead-letter persistence, replay execution, workflow workers, RBAC/audit enforcement, integration runtime, AI runtime, or production hardening until the user reviews this checkpoint and explicitly continues.
