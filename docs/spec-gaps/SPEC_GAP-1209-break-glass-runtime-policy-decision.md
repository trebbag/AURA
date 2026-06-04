# SPEC_GAP-1209: Break-Glass Runtime Policy Decision

Status: Resolved

## Area

Production readiness queue item 117.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `AGENTS.md`

## Gap

Break-glass runtime requires eligibility, approval workflow, session limits, warnings, audit, alerts, post-review, consent/privacy boundaries, tenant isolation, and incident handling. Current implementation has no approved break-glass execution path.

## Decision

Option 1 is selected: break-glass runtime policy decision metadata only.

The work may define prerequisites and evidence requirements, but it must not execute break-glass sessions.

## Safe Fallback

Keep break-glass as a blocked policy label until identity, RBAC, audit, privacy, and incident review are approved.

## Blocked Runtime Behavior

No break-glass session, elevated permission, approval workflow execution, alert emission, audit write, PHI access, consent override, incident creation, or production behavior is authorized.
