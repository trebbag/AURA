# SPEC_GAP-0481 - Read-only health non-health disabled operation test pack

## Status
Resolved with Option 1.

## Area / Module
API runtime / non-health disabled tests.

## Source Artifacts
- `apps/api/src/api-stubs-smoke.mjs`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The 1,242 non-health operations must remain disabled after health handlers are added.

## Why Codex Cannot Decide
Non-health handlers require separate authorization and safety review.

## Safe Implementation Fallback
Assert non-health operations are not present in the health handler map and known non-health operation input fails safely.

## Recommended Decision Options
1. Option 1: Add non-health disabled-operation assertions.
2. Option 2: Activate non-health read handlers. This is blocked.
3. Option 3: Leave non-health status implicit. This is weaker.

## Selected Option
Option 1.

## Implementation Boundary
No non-health handler may be callable.
