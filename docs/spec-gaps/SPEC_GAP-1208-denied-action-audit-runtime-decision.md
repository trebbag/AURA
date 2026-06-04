# SPEC_GAP-1208: Denied-Action Audit Runtime Decision

Status: Resolved

## Area

Production readiness queue item 116.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `apps/api/src/audit-persistence-implementation-decision.mjs`

## Gap

Denied-action audit runtime requires actor and tenant correlation, PHI-safe evidence, raw payload redaction, append-only storage, failure modes, retention policy, and access-log boundaries. Audit persistence is not authorized.

## Decision

Option 1 is selected: denied-action audit runtime decision metadata only.

The work may define audit prerequisites, but it must not create denied-action audit records.

## Safe Fallback

Return safe denied labels in metadata-only previews and keep `auditRef` as `not_persisted`.

## Blocked Runtime Behavior

No denied-action audit record creation, audit table write, access-log write, actor correlation runtime, payload capture, database access, retention job, redaction job, or production behavior is authorized.
