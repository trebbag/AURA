# SPEC_GAP-1221: Workflow Observability Decision

Status: Resolved

## Area

Production readiness queue item 129.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `packages/workflows/src/index.mjs`

## Gap

Workflow observability requires run history, temporal trace, queue metrics, failure dashboards, audit links, redaction, retention, and production telemetry policy. Current workflow history and metrics are synthetic labels only.

## Decision

Option 1 is selected: workflow observability decision metadata only.

The work may define observability prerequisites and future gates, but it must not record workflow history or emit telemetry.

## Safe Fallback

Keep observability as report metadata and blocked runtime evidence.

## Blocked Runtime Behavior

No workflow history persistence, metric emission, trace export, alert creation, audit write, access-log write, database read/write, event emission, workflow routing, external telemetry call, or production behavior is authorized.
