# Current Active Build

Status: Review / Runtime Transition Checkpoint 82

## Active phase

Runtime Transition - RBAC enforcement implementation decision.

## Current default build unit

One explicit runtime-foundation checkpoint segment per review cycle.

## Current active task

Build queue checkpoint 82:

- decide identity integration prerequisites before any Entra/OIDC/SAML or identity-provider calls;
- decide token validation prerequisites before any authorization-header parsing or token verification;
- decide role/permission binding prerequisites before any RBAC/ABAC enforcement;
- decide denied-action behavior prerequisites before any executable denial or denied-action audit write;
- keep current dev-route permissions as visible scaffolding only.

## Current objective

Close checkpoint 82 while preserving synthetic-only runtime boundaries. The output is review evidence only: a source-backed RBAC enforcement decision packet, import-only report helpers, PHI-safe preview labels, smoke coverage, and roadmap/ledger evidence.

The current output does not implement token validation, identity-provider calls, session creation, RBAC enforcement, ABAC enforcement, authorization decisions, real action denial, denied-action audit writes, audit/access-log persistence, live database access, production API exposure, event/workflow behavior, writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Checkpoints 45-81 are marked `Done`.
- Checkpoint 82 is marked `Review`.
- Checkpoints 83-84 remain `Queued`.

This does not mean backend production runtime, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, production database persistence, production event readiness, production workflow readiness, enforceable RBAC, audit persistence, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1173-rbac-enforcement-implementation-decision.md` selects Option 1 for metadata-only RBAC enforcement implementation decisions.
- `apps/api/src/rbac-enforcement-implementation-decision.mjs` exposes `buildApiRbacEnforcementImplementationDecisionReport()`, `validateApiRbacEnforcementImplementationDecision()`, and `previewApiRbacEnforcementDecisionInput()`.
- `apps/api/src/index.mjs` re-exports the checkpoint 82 decision helpers and includes the decision report in the API stub registry report.
- `apps/api/src/api-stubs-smoke.mjs` proves source-backed RBAC matrix counts, PHI-safe unknown input handling, zero routes, zero active routes on import, zero production exposure, `auditRef: not_persisted`, visible permission scaffolding only, and blocked enforcement behavior.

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
- role/permission binding enforcement;
- RBAC enforcement;
- ABAC enforcement;
- authorization decisions;
- executable denied-action behavior;
- denied-action audit writes;
- audit persistence;
- access-log persistence;
- break-glass execution;
- consent/ROI evaluation;
- live database connections;
- external database access;
- SQL migrations;
- SQL statement generation;
- SQL statement execution;
- durable database persistence;
- event bus middleware;
- real event producers;
- real event consumers;
- workflow workers;
- queue runners;
- schedulers;
- workflow routing;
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

Stop for user review after checkpoint 82 reaches green local gates and the build ledger/checklist evidence is updated.

Do not start checkpoint 83, audit persistence implementation decisions, live database access, production API exposure, RBAC/audit enforcement, integration runtime, AI runtime, production hardening, or any executable authorization behavior until the user reviews this checkpoint and explicitly continues.
