# SPEC_GAP-1204: Token Validation and Session Runtime Decision

Status: Resolved

## Area

Production readiness queue item 112.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `apps/api/src/rbac-enforcement-implementation-decision.mjs`

## Gap

Token validation and session runtime require verified issuer/audience, signing key discovery, replay defense, expiration policy, session binding, timeout, refresh, tenant binding, safe error handling, audit, and rollback behavior. The current code has no approved identity runtime.

## Decision

Option 1 is selected: token validation and session runtime decision metadata only.

The work may document required controls and future gates, but it must not validate tokens or create sessions.

## Safe Fallback

Keep all permissions visible scaffolding only and deny executable auth behavior until identity and audit decisions are complete.

## Blocked Runtime Behavior

No authorization-header parsing, token verification, session creation, replay defense runtime, timeout enforcement, tenant session binding, identity-provider call, RBAC enforcement, audit persistence, or production behavior is authorized.
