# SPEC_GAP-1156 - M07 Synthetic Task DB Schema Decision

Status: Resolved

## Area / Module

M07 AURA PreVisit / synthetic task-state persistence.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `docs/generated/spec-index.md`
- `apps/api/src/m07-synthetic-task-state-db-repository.mjs`

## Missing Or Conflicting Detail

The source SQL includes `aura.m07_visit_prep_task`, but the current runtime transition does not authorize a live database connection, tenant identity mapping, audit persistence, RBAC enforcement, migration execution, or production API exposure.

## Decision

Option 1 is selected: use `aura.m07_visit_prep_task` as the source-backed schema label for the M07 synthetic task-state database harness only.

The current tranche may record schema decision evidence, tenant/site labels, idempotency labels, reset/seed labels, audit-boundary labels, and rollback-probe labels. It must not add live database access or durable persistence.

## Safe Implementation

- Preserve `aura.m07_visit_prep_task` as the selected source SQL object.
- Preserve synthetic labels only for tenant, site, task keys, actor roles, owner roles, due windows, and source references.
- Keep `auditRef` as `not_persisted`.
- Keep permissions as visible role scaffolding only.
- Keep all real runtime side effects disabled.

## Still Blocked

- live database connection;
- SQL execution;
- durable database persistence;
- tenant identity resolution;
- RBAC enforcement;
- audit/access-log persistence;
- events, workflow routing, writeback, patient messaging, AI, clinical, billing, claims, orders, medical necessity, infection-control, or production behavior.
