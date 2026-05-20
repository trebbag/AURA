# SPEC_GAP-0466 - Read-only health response envelope binding

## Status
Resolved with Option 1.

## Area / Module
API runtime / envelope binding.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0038-api-response-envelope-contract.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The import-only health response must prove conformance to the canonical envelope.

## Why Codex Cannot Decide
Envelope drift would undermine future API runtime consistency.

## Safe Implementation Fallback
Return exactly the canonical envelope field set in tests.

## Recommended Decision Options
1. Option 1: Bind health metadata output to the canonical envelope.
2. Option 2: Add alternate health payload shape. This is not needed.
3. Option 3: Defer envelope conformance. This weakens future API readiness.

## Selected Option
Option 1.

## Implementation Boundary
Envelope output is an in-process object only and not an HTTP response.
