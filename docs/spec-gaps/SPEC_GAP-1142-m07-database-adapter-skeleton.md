# SPEC_GAP-1142: M07 Database Adapter Skeleton

Status: Resolved

## Area

M07 synthetic task-state database adapter boundary.

## Source artifacts

- `docs/spec-gaps/SPEC_GAP-1141-m07-synthetic-persistence-seed-reset-policy.md`
- `apps/api/src/m07-synthetic-task-state-db-repository.mjs`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task`

## Gap

The next safe step after a process-local synthetic database harness is an adapter skeleton that defines future DB-backed method names and blockers without configuring a database client or executing SQL.

## Decision

Option 1 is selected: add an import-only adapter contract and validation report. It may expose method descriptors for future database work, but all executable database operations remain blocked.

Blocked:

- database client configuration;
- live database reads or writes;
- SQL generation or execution;
- migrations;
- audit persistence;
- RBAC enforcement;
- event emission;
- workflow routing;
- writeback;
- external calls;
- AI;
- clinical/billing/infection-control behavior;
- production behavior.

## Safe fallback

Adapter calls return metadata-only blocked responses with PHI-safe labels and no raw-value echo.

