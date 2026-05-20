# SPEC_GAP-0458 - Read-only health operation inventory lock

## Status
Resolved with Option 1.

## Area / Module
API runtime / operation inventory.

## Source Artifacts
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The exact endpoint count must be stable for the first read-only API runtime tranche.

## Why Codex Cannot Decide
Changing the count without a source update would either omit a source-backed module health operation or activate an unsupported route.

## Safe Implementation Fallback
Lock the implementation to exactly 36 handlers and 1,242 disabled non-health operation descriptors.

## Recommended Decision Options
1. Option 1: Implement exactly one import-only health handler per M00-M35 health operation.
2. Option 2: Implement fewer handlers. This would leave modules inconsistent.
3. Option 3: Implement non-health handlers. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
All non-health OpenAPI operations remain disabled descriptors only.
