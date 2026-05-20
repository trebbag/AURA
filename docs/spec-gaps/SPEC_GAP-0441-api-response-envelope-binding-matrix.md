# SPEC_GAP-0441 - API response envelope binding matrix

## Status
Resolved with Option 1.

## Area / Module
API runtime / response envelope binding.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0038-api-response-envelope-contract.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The canonical response envelope fields exist, but endpoint handlers and live HTTP serialization remain unapproved.

## Why Codex Cannot Decide
Response serialization affects API runtime behavior, error handling, audit references, permissions metadata, and payload safety.

## Safe Implementation Fallback
Keep envelope binding as static metadata and preview evidence only.

## Recommended Decision Options
1. Option 1: Link operation families to envelope fields as metadata only.
2. Option 2: Serialize live HTTP responses now. This is blocked.
3. Option 3: Defer envelope binding. This weakens future handler review.

## Selected Option
Option 1.

## Implementation Boundary
No HTTP responses, serializers, endpoint handlers, or domain payload generation may be added.
