# Current Active Build

Status: Review / Production Readiness Checkpoints 124-138

## Active phase

Production Readiness Workflow/Event/Integration Runtime-Boundary Decisions - task ownership, task completion, SLA/escalation, workflow worker and observability prerequisites, event runtime/storage/producer/consumer/dead-letter/replay/event-workflow prerequisites, integration architecture, and SMART/FHIR read-only integration prerequisites.

## Current default build unit

One safe production-readiness checkpoint batch per review cycle when the user explicitly requests a larger tranche.

## Current active task

Production readiness work queue items 124-138:

- decide task assignment and ownership runtime prerequisites;
- decide task completion runtime prerequisites;
- decide SLA timer runtime prerequisites;
- decide escalation runtime prerequisites;
- decide workflow worker runtime prerequisites;
- decide workflow observability prerequisites;
- decide event runtime implementation prerequisites;
- decide event envelope durable storage prerequisites;
- decide event producer runtime prerequisites;
- decide event consumer runtime prerequisites;
- decide dead-letter runtime prerequisites;
- decide replay runtime prerequisites;
- decide event-to-workflow runtime prerequisites;
- decide integration architecture prerequisites;
- decide SMART/FHIR read-only integration prerequisites.

## Current objective

Close items 124-138 as a combined decision/control package while preserving all production runtime blockers. The output is review evidence only: resolved SPEC_GAP records, import-only API report helpers, smoke coverage, roadmap/checklist evidence, and build-ledger evidence.

The current output does not implement task assignment mutation, task completion mutation, due-window persistence, SLA timers, pause/stop timer behavior, escalation routing, notifications, workflow workers, queue runners, schedulers, workflow routing, workflow task mutation, workflow transition execution, workflow history persistence, queue metrics, failure dashboards, telemetry emission, event bus middleware, event producer runtime, event consumer runtime, event envelope durable storage, dead-letter persistence, replay execution, event-to-workflow advancement, integration clients, credential reads, SMART launch, OAuth scope requests, token validation, FHIR patient reads, FHIR encounter reads, external calls, PHI reads, SQL migrations, SQL execution, live database access, audit persistence, patient messaging, writeback, AI behavior, clinical behavior, billing behavior, infection-control behavior, product behavior, or production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Production-readiness checkpoints 45-137 are marked `Done`.
- Production-readiness checkpoint 138 is marked `Review`.

This does not mean backend production runtime, browser API transport, production listener exposure, identity integration, token/session validation, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, SMART/FHIR runtime, production database persistence, production event readiness, production workflow readiness, enforceable RBAC, ABAC, audit persistence, access-log persistence, security telemetry runtime, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1185-production-readiness-remaining-work-queue.md` and `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md` enumerate the remaining work from the current state through production readiness while preserving future SPEC_GAP gates for executable runtime behavior.
- `docs/spec-gaps/SPEC_GAP-1216-task-assignment-ownership-runtime-decision.md` through `docs/spec-gaps/SPEC_GAP-1230-smart-fhir-readonly-integration-decision.md` select Option 1 for decision/control-only production-readiness checkpoints 124-138.
- `apps/api/src/production-readiness-checkpoints-124-138.mjs` exposes `productionReadinessCheckpoints124to138Policy`, `productionReadinessCheckpoints124to138DecisionMatrix`, `buildProductionReadinessCheckpoints124to138Report()`, and `validateProductionReadinessCheckpoints124to138()`.
- `apps/api/src/index.mjs` re-exports the checkpoint 124-138 helpers and includes the decision report in the API stub registry report.
- `apps/api/src/api-stubs-smoke.mjs` proves the 124-138 package cites fifteen SPEC_GAPs, has fifteen checkpoint rows, has zero routes, zero active routes on import, zero production exposure, `auditRef: not_persisted`, visible permission scaffolding only, PHI-safe report text, and blocked workflow/event/integration runtime behavior.

## Explicitly not active

- task assignment mutation;
- task reassignment mutation;
- task completion mutation;
- staff verification record creation;
- due-window persistence;
- SLA timer execution;
- SLA pause/stop execution;
- escalation routing;
- notifications;
- workflow worker startup;
- queue runners;
- schedulers;
- workflow routing;
- workflow task mutation;
- workflow transition execution;
- workflow record persistence;
- workflow history persistence;
- queue metric emission;
- trace export;
- failure dashboards;
- event bus middleware;
- event producers;
- event consumers;
- event emission;
- event consumption;
- durable event storage;
- event envelope persistence;
- dead-letter runtime;
- dead-letter persistence;
- replay execution;
- replay job persistence;
- event-to-workflow advancement;
- workflow advancement from events;
- integration client creation;
- credential reads;
- SMART launch;
- OAuth scope requests;
- token validation;
- FHIR patient read;
- FHIR encounter read;
- PHI read;
- external system calls;
- browser API transport;
- production browser client transport;
- production HTTP listeners;
- public API routes;
- listener binding;
- authorization-header parsing;
- identity-provider calls;
- RBAC enforcement;
- ABAC enforcement;
- audit storage migrations;
- audit writer runtime;
- audit record creation;
- audit/access-log persistence;
- live database connections;
- external database access;
- SQL migrations;
- SQL statement generation;
- SQL statement execution;
- durable database persistence;
- EHR/PM writeback;
- payer calls;
- patient messaging;
- model gateway calls;
- RAG retrieval;
- prompt execution;
- tool execution;
- agent runs;
- AI output generation;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions;
- infection-control room release;
- care-program activation;
- product behavior;
- production behavior.

## Stop condition

Stop for user review after checkpoints 124-138 reach green local gates and build ledger/checklist evidence is updated.

Do not start checkpoint 139, HL7/ADT ingestion, Records/HIE retrieval integration, payer API integration, patient messaging integration, RTLS live boundary, EHR/PM writeback, data platform runtime, analytics runtime, AI runtime, production hardening, or any executable production-readiness behavior until the user reviews this checkpoint and explicitly continues.
