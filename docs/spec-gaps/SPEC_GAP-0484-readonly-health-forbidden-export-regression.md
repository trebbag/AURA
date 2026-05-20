# SPEC_GAP-0484 - Read-only health forbidden export regression

## Status
Resolved with Option 1.

## Area / Module
API runtime / forbidden export tests.

## Source Artifacts
- `apps/api/src/api-stubs-smoke.mjs`
- `docs/spec-gaps/SPEC_GAP-0439-api-handler-forbidden-export-scan.md`

## Missing Or Conflicting Detail
Adding health handlers must not add server, listener, router, or broader runtime export names.

## Why Codex Cannot Decide
Forbidden exports would signal unapproved runtime activation.

## Safe Implementation Fallback
Keep existing forbidden-export smoke coverage and add health-runtime report evidence.

## Recommended Decision Options
1. Option 1: Keep forbidden runtime exports absent.
2. Option 2: Export server/router helpers. This is blocked.
3. Option 3: Rely on manual review. This is weaker.

## Selected Option
Option 1.

## Implementation Boundary
No `startServer`, `listen`, router registration, database, audit, event, workflow, or writeback runtime export may be added.
