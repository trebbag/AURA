# SPEC_GAP-0462 - Authorized roles metadata-only policy

## Status
Resolved with Option 1.

## Area / Module
API runtime / role metadata.

## Source Artifacts
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
OpenAPI health operations include role metadata, but RBAC/ABAC enforcement is not activated.

## Why Codex Cannot Decide
Real authorization requires identity, tenant, role, consent, break-glass, audit, and denial behavior decisions.

## Safe Implementation Fallback
Expose only a label that roles are OpenAPI metadata and are not enforced.

## Recommended Decision Options
1. Option 1: Keep authorized roles as non-enforced metadata.
2. Option 2: Enforce RBAC for health handlers now. This is blocked.
3. Option 3: Omit permission metadata entirely. This weakens traceability.

## Selected Option
Option 1.

## Implementation Boundary
No live authorization, denial, consent evaluation, break-glass behavior, or identity-system call may be added.
