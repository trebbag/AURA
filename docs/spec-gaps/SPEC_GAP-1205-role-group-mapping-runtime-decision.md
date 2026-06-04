# SPEC_GAP-1205: Role/Group Mapping Runtime Decision

Status: Resolved

## Area

Production readiness queue item 113.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `apps/api/src/rbac-enforcement-implementation-decision.mjs`

## Gap

Runtime mapping from Entra/groups to AURA roles requires group source authority, role bundle policy, small-clinic bundling, tenant scoping, conflict resolution, deny-by-default behavior, break-glass exceptions, and audit evidence. Current role labels are non-enforced scaffolding.

## Decision

Option 1 is selected: role/group mapping runtime decision metadata only.

The work may define prerequisites and mapping evidence requirements, but it must not enforce role mappings.

## Safe Fallback

Keep roles as display labels and disabled-action context only.

## Blocked Runtime Behavior

No Entra group read, role mapping execution, role bundle enforcement, permission binding, tenant-scoped authorization, denied-action runtime, audit write, or production behavior is authorized.
