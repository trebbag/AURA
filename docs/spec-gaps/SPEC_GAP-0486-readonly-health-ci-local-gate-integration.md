# SPEC_GAP-0486 - Read-only health CI local gate integration

## Status
Resolved with Option 1.

## Area / Module
API runtime / local and CI gates.

## Source Artifacts
- `apps/api/package.json`
- `apps/api/src/api-stubs-smoke.mjs`
- `.github/workflows`

## Missing Or Conflicting Detail
The health-handler tranche needs local and CI evidence, but no workflow mutation is required.

## Why Codex Cannot Decide
Changing CI settings or branch protection is out of scope for this runtime tranche.

## Safe Implementation Fallback
Use existing API, source/contract, workspace, security, and build gates.

## Recommended Decision Options
1. Option 1: Integrate assertions into existing smoke and gate commands.
2. Option 2: Mutate GitHub Actions. This is out of scope.
3. Option 3: Skip full gates. This is not acceptable.

## Selected Option
Option 1.

## Implementation Boundary
No CI workflow, branch protection, or dependency policy mutation may be added.
