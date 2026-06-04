# SPEC_GAP-1206: RBAC/ABAC Route Guard Runtime Decision

Status: Resolved

## Area

Production readiness queue item 114.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Gap

Route guard runtime requires authenticated actor context, tenant isolation, route-to-permission mapping, ABAC attributes, denied states, safe redirects/errors, audit, tests, and production listener boundaries. These are not approved in the current tranche.

## Decision

Option 1 is selected: RBAC/ABAC route guard runtime decision metadata only.

The work may define the prerequisite matrix, but it must not enforce route guards.

## Safe Fallback

Keep route visibility and permission copy as synthetic UI metadata only.

## Blocked Runtime Behavior

No route guard registration, permission enforcement, ABAC evaluation, tenant access decision, denied-action runtime, audit persistence, token/session dependency, or production behavior is authorized.
