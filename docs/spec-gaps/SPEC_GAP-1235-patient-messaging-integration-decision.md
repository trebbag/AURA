# SPEC_GAP-1235: Patient Messaging Integration Decision

Status: Resolved

## Area

Production readiness queue item 143.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`

## Gap

Patient messaging requires consent/ROI checks, opt-out enforcement, template governance, sensitive-topic policy, human review, channel credentials, delivery/audit storage, and failure handling. Current source artifacts do not authorize outbound messaging runtime.

## Decision

Option 1 is selected: Patient messaging integration decision metadata only.

The work may define prerequisites and future gates, but it must not send SMS/web messages, persist message records, or call messaging providers.

## Safe Fallback

Keep patient messaging as blocked privacy/messaging readiness evidence with future human-review and audit gates.

## Blocked Runtime Behavior

No message send, SMS/web provider call, template execution, opt-out mutation, database write, audit write, event emission, workflow routing, patient communication, writeback, clinical/billing action, or production behavior is authorized.
