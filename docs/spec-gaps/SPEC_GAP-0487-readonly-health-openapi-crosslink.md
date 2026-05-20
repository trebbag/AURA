# SPEC_GAP-0487 - Read-only health OpenAPI crosslink

## Status
Resolved with Option 1.

## Area / Module
API runtime / OpenAPI traceability.

## Source Artifacts
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Each health handler needs direct operation ID, method, path, and module traceability.

## Why Codex Cannot Decide
Traceability prevents invented routes and unsupported handler behavior.

## Safe Implementation Fallback
Build health descriptors directly from generated OpenAPI contract metadata.

## Recommended Decision Options
1. Option 1: Crosslink every health handler to generated OpenAPI metadata.
2. Option 2: Hand-code route names. This risks drift.
3. Option 3: Infer module health routes. This is not allowed.

## Selected Option
Option 1.

## Implementation Boundary
Only source-backed operation metadata may appear in descriptors.
