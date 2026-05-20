# SPEC_GAP-0465 - Read-only health request validation contract

## Status
Resolved with Option 1.

## Area / Module
API runtime / request metadata validation.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0461-readonly-health-request-metadata-label-contract.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The handler must distinguish known health requests from wrong methods, wrong paths, unknown operations, non-health operations, and forbidden payload fields.

## Why Codex Cannot Decide
Validation must remain field-path/code metadata only without becoming live request parsing.

## Safe Implementation Fallback
Add deterministic metadata validation inside the import-only helper.

## Recommended Decision Options
1. Option 1: Validate metadata labels only.
2. Option 2: Validate live request bodies or headers. This is blocked.
3. Option 3: Skip negative-path handling. This weakens safety.

## Selected Option
Option 1.

## Implementation Boundary
Validation errors may include codes, field paths, expected labels, received JSON type labels, and guidance only.
