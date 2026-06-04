# SPEC_GAP-1179: Route and Action Guard Boundary Decision

Status: Resolved

## Area

Runtime transition checkpoint 88: route and action guard boundary before RBAC/ABAC enforcement.

## Source artifacts

- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `docs/spec-gaps/SPEC_GAP-1173-rbac-enforcement-implementation-decision.md`

## Gap

Routes and permissions are source-backed, but the repo does not yet authorize executable route guards, action guards, ABAC evaluation, real denials, denied-action audit writes, or production authorization behavior.

## Decision

Option 1 is selected: metadata-only guard boundary packet.

Blocked in this tranche: route guard enforcement, action guard enforcement, ABAC evaluation, real denied actions, audit writes, production route exposure, and product behavior.

## Safe fallback

Keep disabled action labels and permission scaffolding visible in synthetic UI and dev-route metadata only.
