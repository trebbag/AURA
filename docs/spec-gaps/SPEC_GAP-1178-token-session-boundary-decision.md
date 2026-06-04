# SPEC_GAP-1178: Token and Session Validation Boundary Decision

Status: Resolved

## Area

Runtime transition checkpoint 87: token and session validation boundary before executable authorization.

## Source artifacts

- `AGENTS.md`
- `docs/roadmap/COMMERCIAL_READINESS_MASTER_PLAN.md`
- `docs/spec-gaps/SPEC_GAP-1177-identity-provider-boundary-decision.md`
- `docs/spec-gaps/SPEC_GAP-1173-rbac-enforcement-implementation-decision.md`

## Gap

The repository does not yet define authorization-header parsing, token verification, claim-to-role mapping, session storage, actor identity binding, tenant/site labels, clock skew policy, failure envelopes, or audit requirements.

## Decision

Option 1 is selected: metadata-only token/session boundary packet.

Blocked in this tranche: token verification, session storage, actor binding, authorization decisions, denied-action behavior, audit writes, live database access, and production behavior.

## Safe fallback

Keep permissions as visible role scaffolding only.
