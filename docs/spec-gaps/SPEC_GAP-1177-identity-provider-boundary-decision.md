# SPEC_GAP-1177: Identity Provider Boundary Decision

Status: Resolved

## Area

Runtime transition checkpoint 86: identity provider integration boundary before Entra/OIDC/SAML behavior.

## Source artifacts

- `AGENTS.md`
- `docs/roadmap/COMMERCIAL_READINESS_MASTER_PLAN.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/spec-gaps/SPEC_GAP-1173-rbac-enforcement-implementation-decision.md`

## Gap

The repository identifies Entra/OIDC/SAML readiness as a future target but does not define issuer, audience, JWKS/key rotation, claims, tenant binding, session handling, local-dev fallback, or failure behavior.

## Decision

Option 1 is selected: metadata-only identity boundary packet.

Blocked in this tranche: identity-provider calls, key discovery, token trust, session creation, claims parsing, user provisioning, tenant binding execution, and production login behavior.

## Safe fallback

Preserve synthetic actor/role labels only.
