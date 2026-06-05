# SPEC_GAP-1242: Metric Definitions and Semantic Layer Decision

Status: Resolved

## Area

Production readiness queue item 150.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1_1_PATCHED.sql`
- `docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json`

## Gap

Metric definitions and a semantic layer require source-backed numerator/denominator rules, caveats, quality/revenue/outcomes governance, access policy, testing, and signoff. Current source artifacts do not authorize metric runtime computation.

## Decision

Option 1 is selected: Metric definitions and semantic layer decision metadata only.

The work may define prerequisites and future gates, but it must not compute production metrics or publish a semantic runtime.

## Safe Fallback

Keep metric/semantic layer work as blocked analytics readiness evidence with future definitions and validation gates.

## Blocked Runtime Behavior

No metric computation, semantic model runtime, denominator evaluation, dashboard publication, export, database access, audit write, event emission, workflow routing, billing/quality finalization, or production behavior is authorized.
