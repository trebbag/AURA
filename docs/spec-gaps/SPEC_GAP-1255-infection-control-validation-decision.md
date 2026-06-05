# SPEC_GAP-1255: Infection-Control Validation Decision

Status: Resolved

## Area

Production readiness queue item 163.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`

## Gap

Infection-control validation requires room-release policy, PPE/cleaning policy, human approval, safety tests, audit boundaries, and no override guarantees. Current source artifacts do not authorize infection-control automation or release behavior.

## Decision

Option 1 is selected: Infection-control validation decision metadata only.

The work may define prerequisites and future gates, but it must not release rooms, override PPE/cleaning policy, or automate infection-control decisions.

## Safe Fallback

Keep infection-control validation as blocked safety readiness evidence with future implementation gates.

## Blocked Runtime Behavior

No room release, PPE/cleaning override, infection-control decisioning, exposure routing, patient message, database write, audit write, event emission, workflow routing, EHR/PM writeback, AI output, clinical/billing action, or production behavior is authorized.
