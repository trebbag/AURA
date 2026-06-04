# Current Active Build

Status: Review / Production Readiness Checkpoints 109-123

## Active phase

Production Readiness Runtime-Boundary Decisions - dev/demo client transport, production listener, identity, RBAC/ABAC, audit, privacy, security telemetry, and workflow runtime prerequisites.

## Current default build unit

One safe production-readiness checkpoint batch per review cycle when the user explicitly requests a larger tranche.

## Current active task

Production readiness work queue items 109-123:

- decide dev/demo browser API client transport prerequisites;
- decide production listener host/bind/TLS/CORS/rate-limit/health/readiness boundaries;
- decide Entra/OIDC/SAML provider implementation prerequisites;
- decide token validation and session runtime prerequisites;
- decide role/group mapping runtime prerequisites;
- decide RBAC/ABAC route guard runtime prerequisites;
- decide action guard runtime prerequisites;
- decide denied-action audit runtime prerequisites;
- decide break-glass runtime policy prerequisites;
- decide consent/ROI privacy guard runtime prerequisites;
- decide audit storage migration prerequisites;
- decide audit writer runtime prerequisites;
- decide access log and security telemetry runtime prerequisites;
- decide workflow runtime implementation prerequisites;
- decide M04 workflow transition runtime prerequisites.

## Current objective

Close items 109-123 as a combined decision/control package while preserving all production runtime blockers. The output is review evidence only: resolved SPEC_GAP records, import-only API report helpers, smoke coverage, roadmap/checklist evidence, and build-ledger evidence.

The current output does not implement browser API calls, production browser transport, credential reads, production listeners, listener binding, TLS/CORS/rate-limit configuration, identity-provider calls, OIDC discovery, SAML processing, JWKS fetch, token validation, session creation, role/group mapping enforcement, RBAC/ABAC enforcement, route guards, action guards, denied-action runtime, break-glass execution, consent/ROI evaluation, audit storage migrations, audit writers, audit/access-log persistence, security telemetry emission, alerting, incident creation, SQL migrations, SQL execution, live database access, workflow workers, queue runners, schedulers, workflow routing, M04 transition execution, event behavior, external integrations, AI behavior, clinical behavior, billing behavior, infection-control behavior, product behavior, or production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Production-readiness checkpoints 45-122 are marked `Done`.
- Production-readiness checkpoint 123 is marked `Review`.

This does not mean backend production runtime, browser API transport, production listener exposure, identity integration, token/session validation, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, production database persistence, production event readiness, production workflow readiness, enforceable RBAC, ABAC, audit persistence, access-log persistence, security telemetry runtime, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1185-production-readiness-remaining-work-queue.md` and `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md` enumerate the remaining work from the current state through production readiness while preserving future SPEC_GAP gates for executable runtime behavior.
- `docs/spec-gaps/SPEC_GAP-1201-dev-demo-browser-api-client-transport-decision.md` through `docs/spec-gaps/SPEC_GAP-1215-m04-workflow-transition-runtime-decision.md` select Option 1 for decision/control-only production-readiness checkpoints 109-123.
- `apps/api/src/production-readiness-checkpoints-109-123.mjs` exposes `productionReadinessCheckpoints109to123Policy`, `productionReadinessCheckpoints109to123DecisionMatrix`, `buildProductionReadinessCheckpoints109to123Report()`, and `validateProductionReadinessCheckpoints109to123()`.
- `apps/api/src/index.mjs` re-exports the checkpoint 109-123 helpers and includes the decision report in the API stub registry report.
- `apps/api/src/api-stubs-smoke.mjs` proves the 109-123 package cites fifteen SPEC_GAPs, has fifteen checkpoint rows, has zero routes, zero active routes on import, zero production exposure, `auditRef: not_persisted`, visible permission scaffolding only, PHI-safe report text, and blocked client/listener/identity/RBAC/audit/privacy/telemetry/workflow runtime behavior.

## Explicitly not active

- browser API transport;
- production browser client transport;
- browser network calls from product UI;
- credential reads;
- production HTTP listeners;
- public API routes;
- listener binding;
- TLS/CORS/rate-limit configuration;
- production health/readiness behavior;
- WAF/ingress configuration;
- authorization-header parsing;
- token validation;
- session creation;
- identity-provider calls;
- Entra/OIDC/SAML integration;
- OIDC discovery;
- SAML processing;
- JWKS fetch;
- key discovery;
- claim trust;
- group-to-role mapping execution;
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
- privacy guard execution;
- audit storage migrations;
- audit writer runtime;
- audit record creation;
- audit record writes;
- audit record reads;
- access-log writes;
- audit/access-log persistence;
- audit route activation;
- audit exports;
- security telemetry emission;
- alert creation;
- incident creation;
- retention jobs;
- redaction jobs;
- live database connections;
- external database access;
- SQL migrations;
- migration runners;
- SQL statement generation;
- SQL statement execution;
- durable database persistence;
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
- M04 transition execution;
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

Stop for user review after checkpoints 109-123 reach green local gates and build ledger/checklist evidence is updated.

Do not start checkpoint 124, executable task assignment/ownership runtime, task completion runtime, SLA timers, escalation runtime, workflow workers, event bus runtime, integration runtime, AI runtime, production hardening, or any executable production-readiness behavior until the user reviews this checkpoint and explicitly continues.
