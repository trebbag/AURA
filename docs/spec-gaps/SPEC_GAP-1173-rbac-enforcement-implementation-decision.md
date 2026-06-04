# SPEC_GAP-1173: RBAC Enforcement Implementation Decision

Status: Resolved

## Area

Runtime transition checkpoint 82: prerequisites before any enforceable RBAC, token validation, identity integration, permission binding, or denied-action behavior.

## Source artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
- `docs/spec-gaps/SPEC_GAP-1153-rbac-audit-runtime-predecision.md`
- `docs/spec-gaps/SPEC_GAP-1154-dev-route-rbac-audit-metadata-hardening.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1_1_PATCHED.sql`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`

## Gap

The generated RBAC matrix defines roles, modules, permission labels, and a deny-by-default rule, but the repository still does not authorize executable identity integration, token validation, session handling, claim mapping, permission enforcement, denied-action audit writes, break-glass execution, consent evaluation, access-log persistence, or production authorization behavior.

The current synthetic dev routes expose permission metadata only. They do not validate tokens, call identity providers, enforce RBAC/ABAC, authorize actions, deny real actions, or persist audit/access-log records.

## Decision

Option 1 is selected: add a metadata-only RBAC enforcement implementation decision packet.

The decision packet may:

- summarize the source-backed RBAC matrix;
- list identity integration prerequisites;
- list token validation prerequisites;
- list permission binding prerequisites;
- list denied-action behavior prerequisites;
- list break-glass and consent blockers;
- expose PHI-safe labels and counts;
- validate that all enforcement flags remain false.

Blocked in this tranche:

- token validation;
- identity-provider calls;
- OIDC/SAML/Entra integration;
- session creation;
- RBAC/ABAC enforcement;
- permission authorization;
- real action denial;
- denied-action audit writes;
- audit/access-log persistence;
- break-glass execution;
- consent/ROI evaluation;
- live database access;
- production route exposure;
- product behavior.

## Safe fallback

Keep current permissions as visible role scaffolding only. Keep `auditRef` as `not_persisted`. Continue using the RBAC matrix as source-backed metadata until a later explicit SPEC_GAP authorizes executable enforcement with identity, audit, tenant, failure-mode, and healthcare-safety controls.
