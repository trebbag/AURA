# SPEC_GAP-1176: Level 5 Auth/RBAC/Audit Readiness Decision

Status: Resolved

## Area

Runtime transition checkpoint 85: decide prerequisites before Level 5 auth/RBAC/audit foundation work.

## Source artifacts

- `AGENTS.md`
- `docs/roadmap/COMMERCIAL_READINESS_MASTER_PLAN.md`
- `docs/spec-gaps/SPEC_GAP-1173-rbac-enforcement-implementation-decision.md`
- `docs/spec-gaps/SPEC_GAP-1174-audit-persistence-implementation-decision.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`

## Gap

Level 5 describes auth, RBAC, and audit goals, but the repository still lacks approved identity configuration, token validation, route/action guard enforcement, denied-action audit writes, break-glass policy, consent policy, audit persistence, and production security review.

## Decision

Option 1 is selected: metadata-only Level 5 readiness packet.

Blocked in this tranche: Entra/OIDC/SAML calls, token validation, sessions, RBAC/ABAC enforcement, audit persistence, denied-action audit writes, break-glass execution, consent evaluation, PHI, live database access, and production behavior.

## Safe fallback

Keep role and audit UI labels visible as scaffolding only, with `auditRef: not_persisted`.
