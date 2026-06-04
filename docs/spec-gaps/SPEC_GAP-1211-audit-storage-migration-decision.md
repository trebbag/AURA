# SPEC_GAP-1211: Audit Storage Migration Decision

Status: Resolved

## Area

Production readiness queue item 119.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `apps/api/src/audit-persistence-implementation-decision.mjs`

## Gap

Audit storage migration requires final database platform selection, migration runner, tenant isolation, indexes, retention/redaction policy, rollback probe, seed/reset rules, access controls, and failure-mode handling. These are not approved for execution.

## Decision

Option 1 is selected: audit storage migration decision metadata only.

The work may cite audit storage labels and prerequisites, but it must not add or run migrations.

## Safe Fallback

Keep audit storage objects as source-backed labels and preserve `auditRef: not_persisted`.

## Blocked Runtime Behavior

No SQL migration, migration runner, SQL generation, SQL execution, audit table creation, audit table read/write, live database access, retention job, redaction job, rollback execution, or production behavior is authorized.
