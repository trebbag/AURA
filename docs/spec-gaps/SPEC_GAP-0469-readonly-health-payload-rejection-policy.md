# SPEC_GAP-0469 - Read-only health payload rejection policy

## Status
Resolved with Option 1.

## Area / Module
API runtime / payload boundary.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0422-api-validation-shell-payload-boundary-policy.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Health handlers must reject payload-bearing inputs because only metadata labels are approved.

## Why Codex Cannot Decide
Payload fields can contain PHI, clinical text, billing text, secrets, tokens, or external identifiers.

## Safe Implementation Fallback
Reject `body`, `headers`, `query`, `params`, and `cookies` as forbidden metadata fields.

## Recommended Decision Options
1. Option 1: Reject runtime payload fields with PHI-safe errors.
2. Option 2: Accept payload fields for convenience. This is unsafe.
3. Option 3: Ignore payload fields silently. This weakens safety evidence.

## Selected Option
Option 1.

## Implementation Boundary
No runtime body parser, header parser, query parser, cookie parser, or payload validation may be added.
