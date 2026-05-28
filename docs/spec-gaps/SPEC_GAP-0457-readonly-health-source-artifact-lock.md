# SPEC_GAP-0457 - Read-only health source artifact lock

## Status
Resolved with Option 1.

## Area / Module
API runtime / source artifact lock.

## Source Artifacts
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `packages/contracts/src/index.mjs`
- `docs/generated/spec-index.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The source set for the first handler family must be explicit so generated descriptors are not treated as authorization for broader runtime behavior.

## Why Codex Cannot Decide
Without a source lock, implementation could drift from the OpenAPI health-operation inventory.

## Safe Implementation Fallback
Lock the source set to OpenAPI-generated operations whose method is `GET` and path ends in `/health`.

## Recommended Decision Options
1. Option 1: Use only the 36 source-backed health operations as the activation source.
2. Option 2: Include non-health operations. This is out of scope.
3. Option 3: Infer additional health routes. This is not allowed.

## Selected Option
Option 1.

## Implementation Boundary
No route may be invented, inferred, or activated unless it is in generated OpenAPI contract metadata and matches the health-operation rule.
