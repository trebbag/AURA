# SPEC_GAP-1135: M07 Database-Backed Synthetic Task-State Persistence Foundation

## Status
Resolved - option 1 adopted on 2026-06-02

## Area / module

- M07 AURA PreVisit
- `aura.m07_visit_prep_task`
- Synthetic task-state runtime foundation

## Source artifacts reviewed

- `AGENTS.md`
- `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/spec-gaps/SPEC_GAP-1133-m07-database-backed-synthetic-task-state-persistence-decision.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task`
- `apps/api/src/m07-synthetic-task-state-runtime.mjs`
- `apps/api/src/m07-synthetic-task-state-db-row-projection.mjs`
- `apps/api/src/m07-dev-synthetic-task-state-listener.mjs`

## Missing, ambiguous, or conflicting instruction

The prior checkpoint selected M07 synthetic task state as the first database-backed persistence candidate, but intentionally blocked actual implementation pending explicit approval for schema usage, tenant labels, idempotency, reset/seed behavior, audit boundaries, rollback policy, and test harness scope.

The user has now approved the next runtime tranche. The missing decision is whether Codex may implement a narrow synthetic database-backed persistence foundation without connecting to a live database or enabling production runtime behavior.

## Why Codex cannot decide more

Real database persistence would require live connection policy, tenant identity mapping, auth/RBAC enforcement, audit persistence, migration/rollback controls, PHI controls, and production operational controls. Those details remain outside the approved scope.

## Safety/compliance/product impact

Unsafe implementation could persist patient-like data, bypass tenant isolation, create unaudited regulated state changes, imply production readiness, or become coupled to clinical, billing, workflow, event, writeback, or patient-message behavior.

## Safe implementation fallback

Implement only a dev/test synthetic database harness that models `aura.m07_visit_prep_task` rows in process memory with source-table labels, deterministic seed/reset behavior, idempotent `mark_reviewed`, rollback probe coverage, PHI-safe error labels, and canonical envelopes.

The harness must not configure a database client, connect to a live database, add SQL migrations, persist audit records, enforce RBAC, emit events, route workflows, write back to EHR/PM, call external systems, send messages, execute AI, perform clinical/billing/infection-control behavior, or expose production routes.

## Decision options

1. Implement a dev/test synthetic database harness for M07 task state only.
2. Keep M07 database persistence decision-only.
3. Implement live database-backed persistence.

## Recommended option

Option 1.

This advances runtime meaningfully while preserving the synthetic-only boundary and giving reviewers repository-adapter behavior, idempotency, reset/seed, rollback, and PHI-safety evidence before live DB work.

## Resolution

Adopt option 1.

- Implement a synthetic database harness for M07 task state.
- Use `aura.m07_visit_prep_task` as the source SQL object.
- Seed only five source-backed synthetic task rows.
- Accept only label-safe requests for `read_snapshot`, `mark_reviewed`, and `reset_synthetic_state`.
- Use deterministic idempotency labels for repeated `mark_reviewed` requests.
- Keep `auditRef` as `not_persisted`.
- Keep permissions as visible role scaffolding only.
- Include rollback probe coverage.
- Do not add a live database client, SQL migration, audit persistence, event emission, workflow routing, writeback, patient messaging, AI, clinical, billing, infection-control, or production behavior.
