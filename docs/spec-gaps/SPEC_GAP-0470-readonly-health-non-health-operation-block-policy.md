# SPEC_GAP-0470 - Read-only health non-health operation block policy

## Status
Resolved with Option 1.

## Area / Module
API runtime / non-health operation block.

## Source Artifacts
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The repository contains 1,242 non-health OpenAPI operations that must remain disabled.

## Why Codex Cannot Decide
Non-health operations include read, write, workflow, integration, clinical, billing, AI, and high-risk surfaces requiring separate approvals.

## Safe Implementation Fallback
Reject known non-health operations with `NON_HEALTH_OPERATION_NOT_ACTIVE`.

## Recommended Decision Options
1. Option 1: Keep non-health operations disabled descriptors only.
2. Option 2: Activate read-only non-health operations. This is out of scope.
3. Option 3: Activate write or workflow operations. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
No non-health endpoint handler may be implemented in this tranche.
