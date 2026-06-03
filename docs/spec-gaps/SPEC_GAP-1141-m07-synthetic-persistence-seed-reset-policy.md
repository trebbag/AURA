# SPEC_GAP-1141: M07 Synthetic Persistence Seed and Reset Policy

Status: Resolved

## Area

M07 synthetic task-state persistence foundation.

## Source artifacts

- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task`
- `apps/api/src/m07-synthetic-task-state-db-repository.mjs`

## Gap

The synthetic database harness needs a durable policy artifact for seed versioning, reset semantics, tenant labels, idempotency, rollback probes, and audit boundaries before later database adapter work.

## Decision

Option 1 is selected: define a deterministic seed/reset policy for the process-local harness only.

The policy authorizes:

- deterministic five-row seed from the current M07 synthetic task inventory;
- tenant labels only, not real tenant IDs;
- idempotency labels only;
- reset to synthetic seed state only;
- rollback probe by in-process snapshot restore only;
- `auditRef: not_persisted`.

The policy blocks live database connections, SQL migrations, SQL execution, durable writes, durable audit, RBAC enforcement, events, workflows, writeback, messages, AI, clinical/billing/infection-control behavior, and production behavior.

## Safe fallback

If any future implementation cannot satisfy this policy, stop and create a later SPEC_GAP.

