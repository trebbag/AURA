# Current Active Build

Status: Review / Production Readiness Checkpoints 139-153

## Active phase

Production Readiness Integration/Data Runtime-Boundary Decisions - HL7/ADT ingestion, Records/HIE retrieval, payer API eligibility, prior-auth/referral integration, patient messaging, payment/estimate integration, RTLS live boundary, EHR/PM writeback, low-risk writeback pilot, data platform, analytics ingestion, metric semantic layer, reporting/dashboard runtime, data-quality monitor, and retention/deletion prerequisites.

## Current default build unit

One safe production-readiness checkpoint batch per review cycle when the user explicitly requests a larger tranche.

## Current active task

Production readiness work queue items 139-153:

- decide HL7/ADT ingestion prerequisites;
- decide Records/HIE retrieval integration prerequisites;
- decide eligibility and payer API integration prerequisites;
- decide prior-auth/referral integration prerequisites;
- decide patient messaging integration prerequisites;
- decide payment/estimate integration prerequisites;
- decide RTLS simulator/live boundary prerequisites;
- decide EHR/PM writeback prerequisites;
- decide low-risk writeback pilot prerequisites;
- decide data platform prerequisites;
- decide analytics ingestion pipeline prerequisites;
- decide metric definitions and semantic-layer prerequisites;
- decide reporting and dashboard runtime prerequisites;
- decide data quality monitor prerequisites;
- decide retention and deletion runtime prerequisites.

## Current objective

Close items 139-153 as a combined decision/control package while preserving all production runtime blockers. The output is review evidence only: resolved SPEC_GAP records, import-only API report helpers, smoke coverage, roadmap/checklist evidence, and build-ledger evidence.

The current output does not implement HL7 parsing, ADT feed ingestion, quarantine persistence, Records/HIE retrieval, payer API calls, eligibility runtime, prior-auth/referral submission or status retrieval, patient messaging, SMS/web sending, payment processor calls, final estimate generation, live RTLS ingestion, staff tracking, room/equipment location updates, EHR/PM writeback, low-risk writeback pilot behavior, data platform runtime, warehouse/lake/graph/search runtime, analytics ingestion, metric computation, semantic-layer runtime, reporting/dashboard runtime, exports, data-quality jobs, retention jobs, deletion jobs, legal hold, restore checks, SQL migrations, SQL execution, live database access, audit persistence, event emission, workflow routing, AI behavior, clinical behavior, billing behavior, infection-control behavior, product behavior, or production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Production-readiness checkpoints 45-152 are marked `Done`.
- Production-readiness checkpoint 153 is marked `Review`.

This does not mean integration runtime, writeback runtime, data platform runtime, analytics runtime, retention/deletion runtime, AI runtime, backend production runtime, browser API transport, production listener exposure, identity integration, token/session validation, production database persistence, production event readiness, production workflow readiness, enforceable RBAC, ABAC, audit persistence, access-log persistence, security telemetry runtime, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1185-production-readiness-remaining-work-queue.md` and `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md` enumerate the remaining work from the current state through production readiness while preserving future SPEC_GAP gates for executable runtime behavior.
- `docs/spec-gaps/SPEC_GAP-1231-hl7-adt-ingestion-decision.md` through `docs/spec-gaps/SPEC_GAP-1245-retention-deletion-runtime-decision.md` select Option 1 for decision/control-only production-readiness checkpoints 139-153.
- `apps/api/src/production-readiness-checkpoints-139-153.mjs` exposes `productionReadinessCheckpoints139to153Policy`, `productionReadinessCheckpoints139to153DecisionMatrix`, `buildProductionReadinessCheckpoints139to153Report()`, and `validateProductionReadinessCheckpoints139to153()`.
- `apps/api/src/index.mjs` re-exports the checkpoint 139-153 helpers and includes the decision report in the API stub registry report.
- `apps/api/src/api-stubs-smoke.mjs` proves the 139-153 package cites fifteen SPEC_GAPs, has fifteen checkpoint rows, has zero routes, zero active routes on import, zero production exposure, `auditRef: not_persisted`, visible permission scaffolding only, PHI-safe report text, and blocked integration/writeback/data/analytics/retention runtime behavior.

## Explicitly not active

- HL7 parser creation;
- ADT feed listener startup;
- ADT ingestion;
- quarantine persistence;
- Records/HIE retrieval;
- document retrieval;
- document persistence;
- payer API calls;
- eligibility checks;
- coverage determinations;
- prior-auth/referral status retrieval;
- prior-auth/referral submission;
- patient messaging;
- SMS/web message sending;
- template execution;
- payment processor calls;
- payment collection;
- final estimate generation;
- live RTLS ingestion;
- device sync;
- staff tracking;
- room assignment;
- room/equipment location updates;
- EHR/PM writeback;
- low-risk writeback pilot execution;
- writeback client creation;
- data platform runtime;
- warehouse runtime;
- lake runtime;
- graph runtime;
- search runtime;
- analytics ingestion;
- metric computation;
- semantic-layer runtime;
- reporting runtime;
- dashboard query runtime;
- export generation;
- data-quality jobs;
- anomaly computation;
- retention jobs;
- deletion jobs;
- legal-hold application;
- restore checks;
- data purge;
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

Stop for user review after checkpoints 139-153 reach green local gates and build ledger/checklist evidence is updated.

Do not start checkpoint 154, AI runtime implementation decision, prompt registry runtime, RAG source ingestion, draft-only copilot runtime, tool approval runtime, AI evaluation/governance, production hardening, or any executable integration/data/analytics/retention/AI behavior until the user reviews this checkpoint and explicitly continues.
