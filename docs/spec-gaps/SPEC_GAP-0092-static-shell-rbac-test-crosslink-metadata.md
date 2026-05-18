# SPEC_GAP-0092 - Static Shell RBAC and Test Crosslink Metadata

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
RBAC and test reference metadata for M05, M06, M09, M10, and M12.

## Source artifacts reviewed
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json`
- `packages/contracts/src/generated/spec-contracts.json`
- `packages/test-harness/src/index.mjs`

## Missing or conflicting detail
The static shells should show permission/test traceability without enforcing RBAC, evaluating ABAC, denying actions, opening break-glass, evaluating consent, or creating audit records.

## Why Codex cannot decide
Executable authorization and audit behavior require future source-backed runtime decisions.

## Safe implementation fallback
Expose RBAC and test references as metadata only and assert counts in the deterministic harness.

## Decision options
1. RBAC/test cross-link metadata only.
2. Side-effect-free permission previews.
3. Runtime RBAC enforcement.

## Recommended option
Option 1.

## Resolution
Adopt option 1. RBAC rows and test references are surfaced only as static metadata; enforcement and product behavior remain disabled.

