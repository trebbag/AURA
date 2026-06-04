# Current Active Build

Status: Review / Runtime Transition Checkpoints 84-93

## Active phase

Runtime Transition - auth/RBAC/audit and workflow-runtime readiness decisions.

## Current default build unit

One safe runtime-transition batch per review cycle when the user explicitly requests a larger tranche.

## Current active task

Build queue checkpoints 84-93:

- reconcile checkpoints 65-83 into a single review package;
- decide Level 5 auth/RBAC/audit readiness without enabling enforcement;
- decide identity-provider, token/session, route/action guard, denied-action, break-glass, and consent boundaries;
- decide audit persistence migration readiness without SQL migrations or audit writes;
- decide Level 6 workflow runtime readiness;
- decide M04 workflow transition semantics;
- decide workflow SLA, escalation, queue runner, scheduler, and worker handoff prerequisites.

## Current objective

Close checkpoints 84-93 as a combined metadata-only decision package while preserving synthetic-only runtime boundaries. The output is review evidence only: resolved SPEC_GAP records, import-only API report helpers, smoke coverage, roadmap/checklist evidence, and build-ledger evidence.

The current output does not implement identity-provider calls, token validation, authorization-header parsing, session creation, RBAC enforcement, ABAC enforcement, route guards, action guards, denied-action runtime behavior, break-glass execution, consent/ROI evaluation, audit record creation, audit writes, access-log writes, audit persistence, audit SQL migrations, live database access, event bus behavior, workflow workers, queue runners, schedulers, workflow routing, writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, product behavior, production listeners, public API routes, or production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Checkpoints 45-92 are marked `Done`.
- Checkpoint 93 is marked `Review`.

This does not mean backend production runtime, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, production database persistence, production event readiness, production workflow readiness, enforceable RBAC, audit persistence, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1175-runtime-transition-review-packaging-65-83.md` selects Option 1 for metadata-only review packaging.
- `docs/spec-gaps/SPEC_GAP-1176-level-5-auth-rbac-audit-readiness-decision.md` through `docs/spec-gaps/SPEC_GAP-1184-workflow-sla-escalation-worker-handoff-decision.md` select Option 1 for metadata-only auth/RBAC/audit and workflow readiness decisions.
- `apps/api/src/runtime-transition-checkpoints-84-93.mjs` exposes `runtimeTransitionCheckpoints84to93Policy`, `runtimeTransitionCheckpoints84to93DecisionMatrix`, `buildRuntimeTransitionCheckpoints84to93Report()`, and `validateRuntimeTransitionCheckpoints84to93()`.
- `apps/api/src/index.mjs` re-exports the checkpoint 84-93 helpers and includes the decision report in the API stub registry report.
- `apps/api/src/api-stubs-smoke.mjs` proves the 84-93 package cites ten SPEC_GAPs, has ten checkpoint rows, preserves checkpoint 82 and 83 predecessor evidence, has zero routes, zero active routes on import, zero production exposure, `auditRef: not_persisted`, visible permission scaffolding only, PHI-safe report text, and blocked identity/RBAC/audit/workflow behavior.

## Explicitly not active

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

Stop for user review after checkpoints 84-93 reach green local gates and build ledger/checklist evidence is updated.

Do not start checkpoint 94, executable identity integration, RBAC enforcement, audit persistence, workflow worker activation, event bus runtime, integration runtime, AI runtime, production hardening, or any executable auth/audit/workflow behavior until the user reviews this checkpoint and explicitly continues.
