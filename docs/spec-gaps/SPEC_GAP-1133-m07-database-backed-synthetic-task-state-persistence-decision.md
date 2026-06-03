# SPEC_GAP-1133: M07 Database-Backed Synthetic Task-State Persistence Decision

Status: resolved

## Area / Module

- M07 AURA PreVisit
- `aura.m07_visit_prep_task`
- Synthetic task-state runtime foundation

## Source Artifacts Reviewed

- `AGENTS.md`
- `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task`
- `apps/api/src/m07-synthetic-task-state-runtime.mjs`
- `apps/api/src/m07-synthetic-task-state-persistence-readiness.mjs`
- `apps/api/src/m07-synthetic-task-state-db-row-projection.mjs`

## Missing / Conflicting Detail

The repository now has an import-only M07 process-local synthetic task-state runtime, a database-readiness field map, and a PHI-safe candidate row projection. The next runtime decision must select whether the first database-backed synthetic persistence pilot should target M07 task state or M04 workflow/task state.

The implementation details are not yet complete for:

- tenant and site identity mapping;
- source SQL schema usage;
- idempotency and concurrency;
- synthetic reset/seed policy;
- audit persistence boundaries;
- rollback and migration policy;
- auth/RBAC enforcement;
- test database harness.

## Why Codex Cannot Decide More

Actual database-backed persistence would require tenant-safe durable identifiers, auth/RBAC, audit semantics, idempotency, rollback, reset/seed policy, connection handling, and migration/test policy. Those are runtime-sensitive decisions and cannot be inferred safely from synthetic UI or process-local runtime state.

## Safe Implementation Fallback

Select M07 synthetic task state as the first database-backed persistence candidate and create a decision packet only. Keep durable database reads/writes, repository adapters, SQL migrations, audit persistence, auth/RBAC enforcement, event emission, workflow routing, EHR/PM writeback, payer calls, patient messaging, AI execution, clinical actions, billing actions, infection-control actions, and production behavior blocked.

## Decision Options

1. Choose M07 synthetic task state as the first database-backed persistence candidate and keep this tranche decision-only.
2. Choose M04 synthetic workflow/task state as the first database-backed persistence candidate and keep this tranche decision-only.
3. Implement database-backed synthetic persistence immediately.

## Recommended Option

Option 1.

M07 is the safer first target because it already has an import-only synthetic task-state runtime, explicit task inventory, source SQL field map, candidate row projection, persistence blocker register, and dev-only M07 task-state listener evidence. M04 workflow persistence should follow only after M07 proves the database harness, idempotency, audit, reset/seed, and rollback boundaries.

## Resolution

Approved Option 1:

- M07 is selected as the first database-backed synthetic persistence candidate.
- This tranche produces a database persistence decision packet only.
- Actual database persistence remains blocked until a future explicit implementation SPEC_GAP authorizes the schema usage, tenant labels, idempotency, reset/seed policy, audit boundaries, rollback policy, and test database harness.
- `auditRef` remains `not_persisted`.
- All outputs must remain PHI-safe labels and counts only.
