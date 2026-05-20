# SPEC_GAP-0451 - API runtime PHI-safe error expansion

## Status
Resolved with Option 1.

## Area / Module
API runtime / future error catalog.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0423-api-validation-shell-error-catalog.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Future handlers need PHI-safe error labels, but live runtime errors and payload parsing are not approved.

## Why Codex Cannot Decide
Runtime errors can leak PHI, clinical text, billing text, secrets, tokens, external IDs, or payload snippets if not explicitly controlled.

## Safe Implementation Fallback
Add static future error-code labels only.

## Recommended Decision Options
1. Option 1: Expand PHI-safe error labels as metadata only.
2. Option 2: Emit live runtime errors now. This is blocked.
3. Option 3: Defer error labels until handler implementation. This weakens review.

## Selected Option
Option 1.

## Implementation Boundary
No live error generation, request payload echo, response serialization, logging pipeline, or audit persistence may be added.
