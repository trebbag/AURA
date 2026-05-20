# SPEC_GAP-0437 - API handler source artifact lock

## Status
Resolved with Option 1.

## Area / Module
API runtime / source artifact lock.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0416-api-disabled-validation-shell-lane-authorization.md`
- `docs/spec-gaps/SPEC_GAP-0435-api-validation-shell-human-review-checkpoint.md`
- `packages/runtime-governance/src/cross-runtime-decision-dossier.mjs`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The next API decision needs a stable source list tying OpenAPI metadata, generated contracts, API shell metadata, validation shell metadata, RBAC/audit blockers, and the build ledger together. No source authorizes runtime behavior.

## Why Codex Cannot Decide
Without a source lock, future handler work could accidentally treat generated descriptors as executable product authority.

## Safe Implementation Fallback
Expose source artifacts as PHI-safe metadata on the API handler decision pack.

## Recommended Decision Options
1. Option 1: Lock source artifacts as decision inputs only.
2. Option 2: Treat source artifacts as handler authorization. This is unsafe.
3. Option 3: Leave the next decision without source traceability.

## Selected Option
Option 1.

## Implementation Boundary
The source lock is not runtime behavior and cannot authorize endpoint handlers or product behavior.
