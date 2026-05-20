# SPEC_GAP-0483 - Read-only health envelope field conformance test

## Status
Resolved with Option 1.

## Area / Module
API runtime / envelope tests.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0038-api-response-envelope-contract.md`
- `apps/api/src/api-stubs-smoke.mjs`

## Missing Or Conflicting Detail
Health handler output must keep the canonical field order and field names.

## Why Codex Cannot Decide
Envelope drift would undermine future generated client and endpoint consistency.

## Safe Implementation Fallback
Assert output keys match the canonical envelope field list.

## Recommended Decision Options
1. Option 1: Add envelope conformance assertions.
2. Option 2: Allow a custom health shape. This is unnecessary.
3. Option 3: Defer envelope tests. This weakens readiness.

## Selected Option
Option 1.

## Implementation Boundary
Envelope tests validate in-process objects only, not HTTP serialization.
