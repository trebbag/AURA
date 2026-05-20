# SPEC_GAP-0482 - Read-only health negative request metadata test pack

## Status
Resolved with Option 1.

## Area / Module
API runtime / negative request tests.

## Source Artifacts
- `apps/api/src/api-stubs-smoke.mjs`
- `docs/spec-gaps/SPEC_GAP-0465-readonly-health-request-validation-contract.md`

## Missing Or Conflicting Detail
Wrong method, wrong path, unknown operation, forbidden payload fields, and noisy sensitive values must fail safely.

## Why Codex Cannot Decide
Negative-path behavior is where raw-value leaks and unintended activation are most likely.

## Safe Implementation Fallback
Add PHI-safe negative smoke assertions.

## Recommended Decision Options
1. Option 1: Add negative-path tests.
2. Option 2: Accept noisy request metadata. This is unsafe.
3. Option 3: Throw raw exceptions. This is not PHI-safe.

## Selected Option
Option 1.

## Implementation Boundary
Negative tests must not use real PHI or secrets.
