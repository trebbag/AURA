# SPEC_GAP-1243: Reporting and Dashboard Runtime Decision

Status: Resolved

## Area

Production readiness queue item 151.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`

## Gap

Reporting/dashboard runtime requires approved datasets, access controls, redaction, export policy, metric definitions, audit policy, and dashboard publication controls. Current source artifacts do not authorize reporting runtime.

## Decision

Option 1 is selected: Reporting and dashboard runtime decision metadata only.

The work may define prerequisites and future gates, but it must not run dashboards over live data or generate exports.

## Safe Fallback

Keep reporting/dashboard runtime as blocked analytics/RBAC readiness evidence with future access-control and redaction gates.

## Blocked Runtime Behavior

No reporting runtime, dashboard query, export generation, analytics computation, database access, audit write, event emission, workflow routing, external call, PHI processing, billing/quality finalization, or production behavior is authorized.
