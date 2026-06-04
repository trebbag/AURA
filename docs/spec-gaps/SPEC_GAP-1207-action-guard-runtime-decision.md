# SPEC_GAP-1207: Action Guard Runtime Decision

Status: Resolved

## Area

Production readiness queue item 115.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Component_Registry_v6_1.json`

## Gap

Action guard runtime requires per-action permissions, disabled/denied state parity, server enforcement, hidden mutation path checks, audit records, idempotency, tenant scoping, and healthcare-safety review. Current actions remain synthetic or disabled.

## Decision

Option 1 is selected: action guard runtime decision metadata only.

The work may define action guard prerequisites, but it must not enforce or execute guarded actions.

## Safe Fallback

Keep high-risk actions disabled or local synthetic only, with no server mutation.

## Blocked Runtime Behavior

No action authorization, mutation guard, hidden write path, denied-action execution, audit write, workflow route, patient message, writeback, clinical/billing/infection-control action, or production behavior is authorized.
