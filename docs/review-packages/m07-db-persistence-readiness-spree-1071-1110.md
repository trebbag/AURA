# M07 Database Persistence Readiness Review Package: Spree 1071-1110

## Scope

This review package covers M07 synthetic task-state database persistence readiness only. It maps the current process-local synthetic task-state runtime to the source SQL object `aura.m07_visit_prep_task` and records the blockers that must be resolved before any durable persistence can be implemented.

No database client, SQL migration, repository adapter, durable read/write path, public route, dev listener change, browser network call, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.

## Source Artifacts

- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task`
- `apps/api/src/m07-synthetic-task-state-runtime.mjs`
- `apps/api/src/m07-dev-synthetic-task-state-listener.mjs`
- `docs/spec-gaps/SPEC_GAP-1004-m07-database-persistence-blocker.md`
- `docs/spec-gaps/SPEC_GAP-1028-m07-database-persistence-next-decision.md`
- `docs/spec-gaps/SPEC_GAP-1051-m07-dev-task-state-no-database.md`
- `docs/spec-gaps/SPEC_GAP-1071-m07-db-persistence-readiness-source-lock.md` through `docs/spec-gaps/SPEC_GAP-1110-m07-db-human-review-checkpoint.md`

## Traceability

- Module: `M07`
- Screens: no screen contract changes
- Routes: no route contract changes
- Endpoint handlers: none added
- SQL object: `aura.m07_visit_prep_task` mapped as source metadata only
- Events: none emitted or consumed
- RBAC permissions: none enforced
- Audit: `auditRef` remains `not_persisted`

## Review Evidence

- `m07SyntheticTaskStatePersistenceReadinessPolicy` locks the tranche as Option 1 readiness metadata only.
- `m07SyntheticTaskStatePersistenceFieldMap` records 30 SQL column labels and their current mapping/blocker status.
- `m07SyntheticTaskStatePersistenceRepositoryContract` defines future repository method labels but exposes zero callable methods.
- `m07SyntheticTaskStatePersistenceBlockerRegister` records tenant identity, patient/visit IDs, user mapping, auth/RBAC, audit, idempotency/concurrency, transaction rollback, payload redaction, connection/secret, and migration harness blockers.
- `validateM07SyntheticTaskStatePersistenceReadiness()` fails if database persistence, repository configuration, SQL migration, audit persistence, events, workflow routing, writeback, clinical, billing, infection-control, AI, or product behavior becomes enabled.

## Healthcare Safety Review

This package does not add patient-like identifiers, real PHI, MRNs, DOBs, addresses, phone/email, payer IDs, chart IDs, claim IDs, diagnosis text, medication text, billing text, clinical free text, AI output, secrets, tokens, payload snippets, external IDs, or live integration data.

The persistence readiness report uses table names, column names, index names, blocker codes, SPEC_GAP IDs, counts, and disabled behavior flags only.

## Next Decision

The next runtime choice should be one explicit lane only:

- database-backed synthetic task persistence with tenant/auth/audit/idempotency/migration policy;
- auth/RBAC enforcement;
- audit/access-log persistence;
- production exposure hardening.

Database-backed synthetic persistence is not safe to implement until tenant isolation, role enforcement, audit behavior, idempotency/concurrency, rollback, payload redaction, and test database harness decisions are approved in a future SPEC_GAP.
