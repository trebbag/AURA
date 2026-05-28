# SPEC_GAP-0464 - Read-only health handler contract

## Status
Resolved with Option 1.

## Area / Module
API runtime / handler contract.

## Source Artifacts
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The import-only health handlers need a stable public contract.

## Why Codex Cannot Decide
Without a narrow contract, handlers could drift into live request handling.

## Safe Implementation Fallback
Export handler descriptors, a handler map, a single metadata request handler, and report/validation helpers.

## Recommended Decision Options
1. Option 1: Implement the minimal import-only handler contract.
2. Option 2: Add controller/router contracts. This is blocked.
3. Option 3: Keep only descriptors and no callable handlers. This does not satisfy the activation tranche.

## Selected Option
Option 1.

## Implementation Boundary
Handlers return static metadata envelopes only and do not touch network, storage, identity, audit, workflow, or domain systems.
