# SPEC_GAP-0489 - Read-only health privacy redaction review

## Status
Resolved with Option 1.

## Area / Module
API runtime / privacy and redaction review.

## Source Artifacts
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Missing Or Conflicting Detail
Health negative paths must prove raw patient-like, secret-like, and clinical-text values are not echoed.

## Why Codex Cannot Decide
Runtime helpers can otherwise become a source of accidental sensitive output.

## Safe Implementation Fallback
Add smoke assertions for noisy inputs and PHI-safe output.

## Recommended Decision Options
1. Option 1: Prove redaction through no raw-value echo.
2. Option 2: Include raw values in error details. This is unsafe.
3. Option 3: Skip privacy tests. This is not acceptable.

## Selected Option
Option 1.

## Implementation Boundary
No real PHI, secrets, tokens, patient identifiers, clinical text, billing text, payload snippets, or external IDs may be introduced.
