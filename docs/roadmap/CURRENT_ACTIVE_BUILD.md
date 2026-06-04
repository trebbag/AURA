# Current Active Build

Status: Review / Production Readiness Checkpoints 94-108

## Active phase

Production Readiness Rebaseline - governance closure, demo backend decisions, database/persistence decisions, and read-only API runtime foundation decision.

## Current default build unit

One safe production-readiness checkpoint batch per review cycle when the user explicitly requests a larger tranche.

## Current active task

Production readiness work queue items 94-108:

- close the runtime checkpoint 84-93 review package as roadmap evidence;
- rebaseline the production readiness roadmap;
- define PR stack and release-branch policy boundaries;
- capture founder/product/design synthetic UI acceptance review prerequisites;
- define commercial pilot scope boundaries;
- create the runtime architecture decision dossier;
- define demo tenant/environment labels and lifecycle policy;
- define the production data classification and PHI boundary;
- decide the database platform selection prerequisites;
- decide the database migration harness prerequisites;
- decide the synthetic demo database seed-pack prerequisites;
- decide M07 task persistence runtime prerequisites;
- decide M04 workflow/task persistence runtime prerequisites;
- decide cross-module operational state persistence prerequisites;
- decide read-only API runtime foundation prerequisites.

## Current objective

Close items 94-108 as a combined decision/control package while preserving all production runtime blockers. The output is review evidence only: resolved SPEC_GAP records, import-only API report helpers, smoke coverage, roadmap/checklist evidence, and build-ledger evidence.

The current output does not implement PR merging/retargeting, release branch creation, final database platform selection, database migration runners, SQL migrations, SQL execution, live database access, durable seed data, M07 task persistence, M04 workflow persistence, cross-module state persistence, public API routes, production listeners, route registration, token validation, RBAC/ABAC enforcement, audit persistence, workflow routing, event behavior, external integrations, AI behavior, clinical behavior, billing behavior, infection-control behavior, product behavior, or production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Checkpoints 45-107 are marked `Done`.
- Checkpoint 108 is marked `Review`.

This does not mean backend production runtime, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, production database persistence, production event readiness, production workflow readiness, enforceable RBAC, audit persistence, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1185-production-readiness-remaining-work-queue.md` and `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md` enumerate the remaining work from the current state through production readiness while preserving future SPEC_GAP gates for executable runtime behavior.
- `docs/spec-gaps/SPEC_GAP-1186-close-runtime-checkpoint-84-93-review.md` through `docs/spec-gaps/SPEC_GAP-1200-readonly-api-runtime-foundation-decision.md` select Option 1 for decision/control-only production-readiness checkpoints 94-108.
- `apps/api/src/production-readiness-checkpoints-94-108.mjs` exposes `productionReadinessCheckpoints94to108Policy`, `productionReadinessCheckpoints94to108DecisionMatrix`, `buildProductionReadinessCheckpoints94to108Report()`, and `validateProductionReadinessCheckpoints94to108()`.
- `apps/api/src/index.mjs` re-exports the checkpoint 94-108 helpers and includes the decision report in the API stub registry report.
- `apps/api/src/api-stubs-smoke.mjs` proves the 94-108 package cites fifteen SPEC_GAPs, has fifteen checkpoint rows, has zero routes, zero active routes on import, zero production exposure, `auditRef: not_persisted`, visible permission scaffolding only, PHI-safe report text, and blocked database/API/persistence/runtime behavior.

## Explicitly not active

- PR merge execution, retargeting, or release branch creation;
- production HTTP listeners;
- public API routes;
- production browser client transport;
- browser network calls from product UI;
- token validation;
- authorization-header parsing;
- session creation;
- identity-provider calls;
- Entra/OIDC/SAML integration;
- key discovery;
- claim trust;
- route guards;
- action guards;
- role/permission binding enforcement;
- RBAC enforcement;
- ABAC enforcement;
- authorization decisions;
- executable denied-action behavior;
- denied-action audit writes;
- break-glass execution;
- consent/ROI evaluation;
- audit record creation;
- audit record writes;
- audit record reads;
- access-log writes;
- audit/access-log persistence;
- audit route activation;
- audit exports;
- retention jobs;
- redaction jobs;
- live database connections;
- external database access;
- SQL migrations;
- migration runners;
- SQL statement generation;
- SQL statement execution;
- durable database persistence;
- durable synthetic seed data;
- M07 task persistence;
- M04 workflow/task persistence;
- cross-module operational state persistence;
- final database platform selection;
- event bus middleware;
- real event producers;
- real event consumers;
- event-driven workflow advancement;
- workflow workers;
- queue runners;
- schedulers;
- workflow routing;
- workflow task mutation;
- workflow transition execution;
- SLA timer execution;
- escalation routing;
- worker handoff execution;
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
- product behavior;
- production behavior.

## Stop condition

Stop for user review after checkpoints 94-108 reach green local gates and build ledger/checklist evidence is updated.

Do not start checkpoint 109, dev/demo browser API client transport, executable database migration harness work, durable persistence, read-only API route exposure, identity integration, RBAC enforcement, audit persistence, workflow worker activation, event bus runtime, integration runtime, AI runtime, production hardening, or any executable production-readiness behavior until the user reviews this checkpoint and explicitly continues.
