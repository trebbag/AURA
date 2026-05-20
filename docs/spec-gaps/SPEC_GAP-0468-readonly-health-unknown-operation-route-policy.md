# SPEC_GAP-0468 - Read-only health unknown operation route policy

## Status
Resolved with Option 1.

## Area / Module
API runtime / unknown operation and route safety.

## Source Artifacts
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Unknown operation IDs and paths must fail safely without inferred placeholders.

## Why Codex Cannot Decide
Inferring unknown routes could accidentally expose unapproved API behavior.

## Safe Implementation Fallback
Return unknown labels and PHI-safe errors without echoing raw unknown values.

## Recommended Decision Options
1. Option 1: Reject unknown operation/route metadata safely.
2. Option 2: Infer a health operation from path shape. This is not allowed.
3. Option 3: Throw raw errors. This is not PHI-safe.

## Selected Option
Option 1.

## Implementation Boundary
Unknown inputs never create handlers, routes, or domain payloads.
