# SPEC_GAP-1203: Entra/OIDC/SAML Implementation Decision

Status: Resolved

## Area

Production readiness queue item 111.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `AGENTS.md`

## Gap

Identity-provider implementation requires provider selection, tenant registration, redirect URI policy, JWKS/key discovery, key rotation, claim trust, group/role mapping, failure modes, secret management, session policy, audit boundaries, and privacy review. These are not executable in this tranche.

## Decision

Option 1 is selected: Entra/OIDC/SAML implementation decision metadata only.

The work may define the decision prerequisites for future identity integration, but it must not call providers or validate live tokens.

## Safe Fallback

Keep identity as visible role scaffolding only. Do not infer user identity or access rights from synthetic labels.

## Blocked Runtime Behavior

No Entra call, OIDC discovery, SAML processing, JWKS fetch, token validation, session creation, claim trust, role mapping enforcement, secret read, audit write, or production identity behavior is authorized.
