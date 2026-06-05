# SPEC_GAP-1234: Prior Auth/Referral Integration Decision

Status: Resolved

## Area

Production readiness queue item 142.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`

## Gap

Prior auth/referral integration requires payer/source selection, status retrieval policy, draft request boundaries, human approval, submission authorization, denial handling, privacy controls, and audit boundaries. Current source artifacts do not authorize runtime submission or status retrieval.

## Decision

Option 1 is selected: Prior auth/referral integration decision metadata only.

The work may define prerequisites and future gates, but it must not retrieve statuses, submit requests, or automate payer submission.

## Safe Fallback

Keep prior auth/referral integration as blocked payer readiness evidence with human-approval requirements.

## Blocked Runtime Behavior

No payer status retrieval, auth/referral submission, draft request persistence, denial handling automation, database write, audit write, event emission, workflow routing, patient message, writeback, clinical/billing action, or production behavior is authorized.
