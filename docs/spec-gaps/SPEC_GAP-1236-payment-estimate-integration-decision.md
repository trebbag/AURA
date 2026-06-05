# SPEC_GAP-1236: Payment/Estimate Integration Decision

Status: Resolved

## Area

Production readiness queue item 144.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`

## Gap

Payment/estimate integration requires payment processor setup, estimate/GFE policy, financial-assistance routing, privacy controls, coercion safeguards, audit boundaries, and failure handling. Current source artifacts do not authorize payment or estimate runtime.

## Decision

Option 1 is selected: Payment/estimate integration decision metadata only.

The work may define prerequisites and future gates, but it must not call payment processors, calculate final estimates, or create financial communications.

## Safe Fallback

Keep payment/estimate integration as blocked RCM readiness evidence with non-coercion and human-review boundaries.

## Blocked Runtime Behavior

No payment processor call, payment collection, final estimate generation, financial-assistance routing runtime, database write, audit write, event emission, workflow routing, patient message, writeback, billing finalization, clinical action, or production behavior is authorized.
