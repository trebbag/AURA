# SPEC_GAP-0459 - Import-only health handler boundary

## Status
Resolved with Option 1.

## Area / Module
API runtime / handler boundary.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0446-api-no-live-listener-bootstrap-guard.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The implementation needs handlers for tests, but no source authorizes server bootstrap or route registration.

## Why Codex Cannot Decide
Registering handlers with a server would expose runtime behavior beyond the approved scope.

## Safe Implementation Fallback
Export import-only handler functions that can be called by tests but are not registered with a listener or router.

## Recommended Decision Options
1. Option 1: Use import-only read-only functions.
2. Option 2: Register handlers in a router. This is blocked.
3. Option 3: Start a listener for health checks. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
No server, port listener, router registration, controller class, middleware, or deployment target may be added.
