# SPEC_GAP-1162 - M04 Workflow SQL Migration Decision

Status: Resolved

## Area / Module

M04 AURA Work / synthetic workflow and task migration boundary.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `docs/generated/spec-index.md`
- `docs/spec-gaps/SPEC_GAP-1161-m04-workflow-db-schema-decision.md`
- `packages/workflows/src/index.mjs`

## Missing Or Conflicting Detail

The queue asks for a migration decision, but no source authorizes a live database target, migration runner, rollback target, seeded tenant identity mapping, audit persistence, worker-transition policy, or test database policy for M04 workflow/task persistence.

## Decision

Option 1 is selected: do not add a SQL migration file or migration scaffold in this tranche.

The selected M04 workflow/task objects remain source-backed schema references only. Future migration work requires a new explicit decision covering database target, tenant/site mapping, workflow-run/task transaction policy, idempotency, rollback, audit, test policy, and worker activation boundaries.

## Safe Implementation

- Document the no-migration decision.
- Keep SQL generation and SQL execution disabled.
- Keep all evidence import-only and process-local.
- Keep the existing process-local synthetic workflow database harness as review evidence only.

## Still Blocked

- migration files;
- migration scaffold;
- migration execution;
- live database reads or writes;
- durable workflow/task persistence;
- workflow workers;
- queue runners;
- schedulers;
- event-driven workflow advancement;
- audit persistence;
- RBAC enforcement;
- production route exposure.
