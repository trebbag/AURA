# Current Active Build

Status: Review / Runtime Transition Checkpoint 83

## Active phase

Runtime Transition - audit persistence implementation decision.

## Current default build unit

One explicit runtime-foundation checkpoint segment per review cycle.

## Current active task

Build queue checkpoint 83:

- decide audit/access-log storage prerequisites before any audit record creation or access-log write;
- decide retention and redaction prerequisites before any audit record persistence or export;
- decide tenant isolation and actor correlation prerequisites before any audit read/write;
- decide audit failure-mode prerequisites before any state-changing runtime behavior depends on audit persistence;
- keep current runtime-adjacent routes returning `auditRef: not_persisted`.

## Current objective

Close checkpoint 83 while preserving synthetic-only runtime boundaries. The output is review evidence only: a source-backed audit persistence decision packet, import-only report helpers, PHI-safe preview labels, smoke coverage, and roadmap/ledger evidence.

The current output does not implement audit record creation, audit record writes, audit record reads, access-log writes, audit/access-log persistence, denied-action audit writes, audit route activation, audit exports, retention jobs, redaction jobs, live database access, SQL generation/execution, production API exposure, RBAC enforcement, ABAC enforcement, token validation, event/workflow behavior, writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior.

## Completed checkpoints

- Level 3 module-family visual QA is closed and marked `Done`.
- Import-only synthetic event/workflow foundation is marked `Done`.
- M07 database persistence decision and M04 dev workflow-state route is marked `Done`.
- M07 synthetic database harness and dev-only synthetic event runtime route is marked `Done`.
- Checkpoints 45-82 are marked `Done`.
- Checkpoint 83 is marked `Review`.
- Checkpoint 84 remains `Queued`.

This does not mean backend production runtime, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, production database persistence, production event readiness, production workflow readiness, enforceable RBAC, audit persistence, production readiness, or pilot readiness is complete.

## Current runtime-adjacent outputs

- `docs/spec-gaps/SPEC_GAP-1174-audit-persistence-implementation-decision.md` selects Option 1 for metadata-only audit persistence implementation decisions.
- `apps/api/src/audit-persistence-implementation-decision.mjs` exposes `buildApiAuditPersistenceImplementationDecisionReport()`, `validateApiAuditPersistenceImplementationDecision()`, and `previewApiAuditPersistenceDecisionInput()`.
- `apps/api/src/index.mjs` re-exports the checkpoint 83 decision helpers and includes the decision report in the API stub registry report.
- `apps/api/src/api-stubs-smoke.mjs` proves source-backed audit SQL label counts, source-backed disabled `/audit` operation counts, PHI-safe unknown input handling, zero routes, zero active routes on import, zero production exposure, `auditRef: not_persisted`, visible permission scaffolding only, and blocked audit persistence behavior.

## Explicitly not active

- production HTTP listeners;
- public API routes;
- production browser client transport;
- browser network calls from product UI;
- audit record creation;
- audit record writes;
- audit record reads;
- access-log writes;
- audit/access-log persistence;
- denied-action audit writes;
- audit route activation;
- audit exports;
- retention jobs;
- redaction jobs;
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

Stop for user review after checkpoint 83 reaches green local gates and the build ledger/checklist evidence is updated.

Do not start checkpoint 84, runtime transition review packaging, live database access, production API exposure, RBAC/audit enforcement, integration runtime, AI runtime, production hardening, or any executable audit behavior until the user reviews this checkpoint and explicitly continues.
