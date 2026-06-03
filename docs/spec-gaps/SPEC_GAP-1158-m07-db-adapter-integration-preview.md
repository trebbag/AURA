# SPEC_GAP-1158 - M07 DB Adapter Integration Preview

Status: Resolved

## Area / Module

M07 AURA PreVisit / database adapter preview.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `apps/api/src/m07-synthetic-task-state-db-adapter.mjs`
- `apps/api/src/m07-synthetic-task-state-db-repository.mjs`
- `docs/spec-gaps/SPEC_GAP-1156-m07-synthetic-task-db-schema-decision.md`
- `docs/spec-gaps/SPEC_GAP-1157-m07-synthetic-task-sql-migration-decision.md`

## Missing Or Conflicting Detail

The existing adapter skeleton intentionally blocks database methods. The next safe step is an integration preview over the process-local synthetic database harness, not a real DB adapter.

## Decision

Option 1 is selected: add import-only adapter integration preview evidence that proves the adapter remains blocked for SQL/database calls while the process-local synthetic harness can be reviewed.

## Safe Implementation

- Keep callable database method count at zero.
- Keep blocked method descriptors for future connect/read/write/upsert/reset/migration/SQL operations.
- Preview safe failure labels without raw input echo.
- Confirm no SQL statement is generated or executed.

## Still Blocked

- database client configuration;
- external database access;
- SQL generation;
- SQL execution;
- audit persistence;
- RBAC enforcement;
- event emission;
- workflow routing;
- writeback or production behavior.
