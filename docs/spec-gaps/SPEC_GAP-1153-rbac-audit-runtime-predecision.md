# SPEC_GAP-1153: RBAC and Audit Runtime Predecision

Status: Resolved

## Area

Prerequisites before any synthetic dev route can move from visible role/audit scaffolding to enforceable RBAC or persisted audit behavior.

## Source artifacts

- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.audit_log`
- `apps/api/src/index.mjs`
- `apps/api/src/m07-dev-synthetic-task-state-db-listener.mjs`
- `apps/api/src/m04-dev-synthetic-workflow-state-listener.mjs`
- `apps/api/src/dev-synthetic-event-runtime-listener.mjs`

## Gap

The current dev routes expose visible actor role and permission labels, plus `auditRef: not_persisted`. The source artifacts do not authorize token validation, RBAC/ABAC enforcement, denied-action audit creation, access-log persistence, identity calls, audit storage writes, or production authorization behavior.

## Decision

Option 1 is selected: add a metadata-only RBAC/audit predecision packet that lists the required future decisions before enforcement or persistence may begin.

Required future decisions include:

- identity and token validation boundary;
- role/permission binding;
- denied-action evidence policy;
- audit/access-log storage and migration;
- tenant and actor label mapping;
- persistence failure modes and rollback;
- healthcare-safety review.

Blocked:

- auth enforcement;
- RBAC/ABAC enforcement;
- denied-action audit writes;
- audit/access-log persistence;
- identity-provider calls;
- database access;
- product behavior.

## Safe fallback

Keep dev-route permissions as visible scaffolding only and keep `auditRef` as `not_persisted`.

