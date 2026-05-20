# SPEC_GAP-0460 - Read-only health response envelope scope

## Status
Resolved with Option 1.

## Area / Module
API runtime / response envelope.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0038-api-response-envelope-contract.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Health handlers require a response shape, but live HTTP serialization remains out of scope.

## Why Codex Cannot Decide
Response shape must preserve the canonical envelope without implying HTTP serving or domain payload generation.

## Safe Implementation Fallback
Return the canonical envelope fields from import-only functions with static metadata only.

## Recommended Decision Options
1. Option 1: Bind health responses to the existing canonical envelope.
2. Option 2: Add HTTP serialization. This is blocked.
3. Option 3: Invent a separate health response shape. This is unnecessary drift.

## Selected Option
Option 1.

## Implementation Boundary
No HTTP response writer, serializer middleware, or domain payload generation may be added.
