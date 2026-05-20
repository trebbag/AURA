# SPEC_GAP-0442 - API auth RBAC dependency matrix

## Status
Resolved with Option 1.

## Area / Module
API runtime / auth and RBAC dependencies.

## Source Artifacts
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `packages/runtime-governance/src/cross-runtime-decision-dossier.mjs`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Endpoint handlers would need authorization behavior, but executable RBAC/ABAC enforcement is still blocked.

## Why Codex Cannot Decide
Authorizing, denying, or gating real actions affects privacy, clinical safety, billing safety, break-glass, consent, and audit evidence.

## Safe Implementation Fallback
Add a static dependency matrix proving endpoint runtime remains blocked until RBAC/ABAC enforcement is explicitly approved.

## Recommended Decision Options
1. Option 1: Add static auth/RBAC dependency labels only.
2. Option 2: Enforce auth/RBAC for handlers now. This is blocked.
3. Option 3: Ignore auth/RBAC dependency. This is unsafe.

## Selected Option
Option 1.

## Implementation Boundary
No authorization, denial, permission-aware routing, break-glass execution, consent evaluation, or caregiver access behavior may be implemented.
