# SPEC_GAP-0467 - Read-only health PHI-safe error catalog

## Status
Resolved with Option 1.

## Area / Module
API runtime / PHI-safe errors.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0451-api-runtime-phi-safe-error-expansion.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Health handlers need deterministic negative-path errors without exposing sensitive input.

## Why Codex Cannot Decide
Raw values may include PHI, secrets, clinical text, billing text, or external IDs.

## Safe Implementation Fallback
Use code, field path, expected label, received JSON type, and guidance only.

## Recommended Decision Options
1. Option 1: Add PHI-safe error metadata only.
2. Option 2: Echo rejected values for debugging. This is unsafe.
3. Option 3: Throw by default. This is inconsistent with the current helper pattern.

## Selected Option
Option 1.

## Implementation Boundary
No raw payload snippets, patient identifiers, clinical text, billing text, tokens, secrets, coordinates, or external IDs may be emitted.
