# SPEC_GAP-1212: Audit Writer Runtime Decision

Status: Resolved

## Area

Production readiness queue item 120.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`

## Gap

Audit writer runtime requires append-only storage, actor/tenant/request correlation, PHI-safe payload policy, failure behavior, idempotency, retention/redaction, alerting, RBAC, and database selection. Audit persistence remains blocked.

## Decision

Option 1 is selected: audit writer runtime decision metadata only.

The work may define audit writer prerequisites, but it must not create an audit writer.

## Safe Fallback

Keep audit references as `not_persisted` and surface audit requirements in decision reports only.

## Blocked Runtime Behavior

No audit writer, audit record creation, audit append, access-log append, database access, event emission, workflow routing, PHI payload storage, alerting, or production behavior is authorized.
