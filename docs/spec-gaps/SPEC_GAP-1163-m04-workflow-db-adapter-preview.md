# SPEC_GAP-1163 - M04 Workflow DB Adapter Preview

Status: Resolved

## Area / Module

M04 AURA Work / workflow database adapter preview.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `packages/workflows/src/index.mjs`
- `docs/spec-gaps/SPEC_GAP-1161-m04-workflow-db-schema-decision.md`
- `docs/spec-gaps/SPEC_GAP-1162-m04-workflow-sql-migration-decision.md`

## Missing Or Conflicting Detail

The next safe step is adapter preview evidence over the existing process-local M04 synthetic workflow database harness. The repository does not yet authorize a real database adapter, connection configuration, SQL execution, workflow worker, queue runner, scheduler, audit persistence, or event-driven workflow advancement.

## Decision

Option 1 is selected: add import-only adapter preview evidence that proves the M04 workflow database adapter boundary remains non-executable.

Allowed preview labels are limited to:

- `read_snapshot_preview`
- `seed_reset_preview`
- `idempotency_preview`
- `rollback_probe_preview`

Executable database and workflow methods remain blocked.

## Safe Implementation

- Keep live database method execution unavailable.
- Keep blocked method descriptors for future connect/query/execute/update/persist/worker/routing operations.
- Preview PHI-safe success/failure labels without raw input echo.
- Confirm no SQL statement is generated or executed.
- Confirm no workflow worker, queue runner, scheduler, event emission, event consumption, or workflow routing is enabled.

## Still Blocked

- database client configuration;
- external database access;
- SQL generation;
- SQL execution;
- audit persistence;
- RBAC enforcement;
- event emission;
- event consumption;
- workflow routing;
- workflow workers;
- queue runners;
- schedulers;
- writeback or production behavior.
