# SPEC_GAP-0439 - API handler forbidden export scan

## Status
Resolved with Option 1.

## Area / Module
API runtime / forbidden export guard.

## Source Artifacts
- `AGENTS.md`
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Missing Or Conflicting Detail
The API package must prove handler-like runtime exports remain absent before a later activation decision.

## Why Codex Cannot Decide
Exports such as `startServer`, `listen`, `registerEndpointHandler`, or `handleRequest` would imply executable API behavior that is not approved.

## Safe Implementation Fallback
Add smoke assertions against forbidden runtime export names.

## Recommended Decision Options
1. Option 1: Expand forbidden export checks and keep API runtime import-only.
2. Option 2: Export runtime handler helpers now. This is blocked.
3. Option 3: Rely on review only. This is weaker than deterministic smoke coverage.

## Selected Option
Option 1.

## Implementation Boundary
The scan may inspect static exports only. It must not start servers, import live frameworks, register handlers, or call network code.
