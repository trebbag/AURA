# Current Active Build

Status: Review / Production Readiness Checkpoints 154-163

## Active phase

Production Readiness AI/Healthcare Safety Runtime-Boundary Decisions - AI runtime implementation, prompt registry runtime, RAG source ingestion, draft-only copilot runtime, tool approval runtime, AI evaluation and safety harness, AI governance evidence, clinical safety validation, revenue integrity validation, and infection-control validation prerequisites.

## Current default build unit

One safe production-readiness checkpoint batch per review cycle when the user explicitly requests a larger tranche.

## Current active task

Production readiness work queue items 154-163:

- decide AI runtime implementation prerequisites;
- decide prompt registry runtime prerequisites;
- decide RAG source ingestion prerequisites;
- decide draft-only copilot runtime prerequisites;
- decide tool approval runtime prerequisites;
- decide AI evaluation and safety-harness prerequisites;
- decide AI governance evidence prerequisites;
- decide clinical safety validation prerequisites;
- decide revenue integrity validation prerequisites;
- decide infection-control validation prerequisites.

## Current objective

Close items 154-163 as a combined decision/control package while preserving all production runtime blockers. The output is review evidence only: resolved SPEC_GAP records, import-only API report helpers, smoke coverage, roadmap/checklist evidence, and build-ledger evidence.

The current output does not implement model gateways, model-provider calls, prompt execution, RAG ingestion, RAG retrieval, vector indexing, copilot response generation, AI output generation, agent runs, tool approval execution, tool execution, prompt registry persistence, prompt version storage, AI evaluations, bias/drift evaluations, model-card publication, governance incident creation, AI audit persistence, clinical validation execution, diagnosis, order creation, denial of care, medical-necessity finalization, coding finalization, charge capture, claim submission, risk-adjustment automation, infection-control validation execution, room release, PPE/cleaning override, SQL migrations, SQL execution, live database access, audit persistence, event emission, workflow routing, patient messaging, EHR/PM writeback, product behavior, or production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Production-readiness checkpoints 45-162 are marked `Done`.
- Production-readiness checkpoint 163 is marked `Review`.

This does not mean AI runtime, clinical safety runtime, revenue integrity runtime, infection-control automation, patient communication runtime, backend production runtime, browser API transport, production listener exposure, identity integration, token/session validation, production database persistence, production event readiness, production workflow readiness, enforceable RBAC, ABAC, audit persistence, access-log persistence, security telemetry runtime, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1185-production-readiness-remaining-work-queue.md` and `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md` enumerate the remaining work from the current state through production readiness while preserving future SPEC_GAP gates for executable runtime behavior.
- `docs/spec-gaps/SPEC_GAP-1246-ai-runtime-implementation-decision.md` through `docs/spec-gaps/SPEC_GAP-1255-infection-control-validation-decision.md` select Option 1 for decision/control-only production-readiness checkpoints 154-163.
- `apps/api/src/production-readiness-checkpoints-154-163.mjs` exposes `productionReadinessCheckpoints154to163Policy`, `productionReadinessCheckpoints154to163DecisionMatrix`, `buildProductionReadinessCheckpoints154to163Report()`, and `validateProductionReadinessCheckpoints154to163()`.
- `apps/api/src/index.mjs` re-exports the checkpoint 154-163 helpers and includes the decision report in the API stub registry report.
- `apps/api/src/api-stubs-smoke.mjs` proves the 154-163 package cites ten SPEC_GAPs, has ten checkpoint rows, has zero routes, zero active routes on import, zero production exposure, `auditRef: not_persisted`, visible permission scaffolding only, PHI-safe report text, and blocked AI/clinical/revenue/infection-control runtime behavior.

## Explicitly not active

- model gateway startup;
- model-provider calls;
- prompt execution;
- RAG source ingestion;
- RAG retrieval;
- vector indexing;
- corpus indexing;
- copilot response generation;
- AI output generation;
- agent runs;
- tool approval execution;
- tool execution;
- prompt registry persistence;
- prompt version storage;
- prompt rollback;
- AI evaluation runs;
- hallucination/refusal test runtime;
- bias/drift evaluation runtime;
- model-card publication;
- AI governance incident creation;
- AI audit persistence;
- clinical safety validation execution;
- diagnosis;
- order creation;
- clinical decision finalization;
- denial of care;
- supervision signoff;
- medical-necessity finalization;
- coding finalization;
- charge capture;
- claim submission;
- risk-adjustment automation;
- collections pressure;
- revenue integrity validation execution;
- infection-control validation execution;
- room release;
- PPE/cleaning policy override;
- exposure routing;
- patient messaging;
- SMS/web message sending;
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
- event bus middleware;
- event producers;
- event consumers;
- event emission;
- event consumption;
- workflow workers;
- queue runners;
- schedulers;
- workflow routing;
- workflow transition execution;
- EHR/PM writeback;
- payer calls;
- integration client creation;
- product behavior;
- production behavior.

## Stop condition

Stop for user review after checkpoints 154-163 reach green local gates and build ledger/checklist evidence is updated.

Do not start checkpoint 164, patient communication safety validation, supervision and scope-of-practice validation, quality/value-based care validation, security architecture review, secrets/credential management, observability, production hardening, or any executable AI/clinical/revenue/infection-control/patient-communication behavior until the user reviews this checkpoint and explicitly continues.
