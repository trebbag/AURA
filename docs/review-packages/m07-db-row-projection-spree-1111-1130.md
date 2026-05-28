# M07 Database Row Projection Preview Review Package: Spree 1111-1130

## Scope

This package adds a non-persistent M07 task-state database row projection preview. It converts the five process-local synthetic task states into PHI-safe candidate row labels for `aura.m07_visit_prep_task` so reviewers can see what remains blocked before any durable persistence pilot.

No SQL statement is generated. No database client, connection string, repository adapter, migration, durable read/write, new route, dev listener change, browser network call, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.

## Source Artifacts

- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task`
- `apps/api/src/m07-synthetic-task-state-runtime.mjs`
- `apps/api/src/m07-synthetic-task-state-persistence-readiness.mjs`
- `docs/spec-gaps/SPEC_GAP-1071-m07-db-persistence-readiness-source-lock.md` through `docs/spec-gaps/SPEC_GAP-1110-m07-db-human-review-checkpoint.md`
- `docs/spec-gaps/SPEC_GAP-1111-m07-db-row-projection-source-lock.md` through `docs/spec-gaps/SPEC_GAP-1130-m07-db-row-projection-human-checkpoint.md`

## Review Evidence

- `m07SyntheticTaskStateDbRowProjectionPolicy` locks this tranche as Option 1 row projection preview only.
- `buildM07SyntheticTaskStateCandidateRows()` emits five candidate row-label objects, one per synthetic task key.
- Every candidate row has `durableWriteAuthorized: false`, `databaseAction: none`, and `sqlStatementGenerated: false`.
- Every candidate row keeps tenant, patient, appointment, visit, and owner identity columns blocked.
- `validateM07SyntheticTaskStateDbRowProjection()` fails if database writes, SQL generation, audit persistence, events, workflow routing, writeback, clinical, billing, infection-control, AI, or product behavior becomes enabled.

## Healthcare Safety Review

The projection emits only synthetic task keys, table labels, column labels, blocked-column labels, blocker codes, state labels, and disabled behavior flags. It does not emit PHI, patient-like identifiers, MRNs, DOBs, addresses, phone/email, payer IDs, chart IDs, claim IDs, diagnosis text, medication text, billing text, clinical free text, AI output, secrets, tokens, payload snippets, external IDs, or live integration data.

## Next Decision

The next runtime choice still requires explicit approval. A database-backed synthetic persistence pilot needs tenant isolation, user mapping, auth/RBAC enforcement posture, audit/access-log behavior, idempotency/concurrency, rollback behavior, payload redaction, connection/secret policy, and test database harness decisions before implementation.
