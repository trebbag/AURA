# SPEC_GAP-1157 - M07 Synthetic Task SQL Migration Decision

Status: Resolved

## Area / Module

M07 AURA PreVisit / synthetic task-state migration boundary.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `docs/generated/spec-index.md`
- `docs/spec-gaps/SPEC_GAP-1156-m07-synthetic-task-db-schema-decision.md`

## Missing Or Conflicting Detail

The queue asks for a migration decision, but no source authorizes a live database target, migration runner, rollback target, seeded tenant identity mapping, audit persistence, or test database policy.

## Decision

Option 1 is selected: do not add a SQL migration or migration scaffold in this tranche.

`aura.m07_visit_prep_task` remains a source-backed schema reference only. Future migration work requires a new explicit decision covering database target, synthetic seed ownership, tenant/site mapping, idempotency, rollback, audit, and test policy.

## Safe Implementation

- Document the no-migration decision.
- Keep SQL generation and SQL execution disabled.
- Keep all evidence import-only and process-local.

## Still Blocked

- migration files;
- migration execution;
- live database reads or writes;
- durable task-state persistence;
- audit persistence;
- RBAC enforcement;
- production route exposure.
