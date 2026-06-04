# SPEC_GAP-1201: Dev/Demo Browser API Client Transport Decision

Status: Resolved

## Area

Production readiness queue item 109.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
- `apps/web/src/m07-dev-runtime-bridge.mjs`
- `apps/api/src/index.mjs`

## Gap

Dev/demo browser API client transport requires a concrete route allowlist, environment gate, fallback policy, error catalog, credential boundary, PHI boundary, and production-disablement proof. Current browser product UI intentionally does not configure production client transport.

## Decision

Option 1 is selected: dev/demo browser API client transport decision metadata only.

The work may document prerequisites and safe labels for future dev/demo transport review, but it must not add browser network calls or production client configuration.

## Safe Fallback

Keep browser-visible product UI on local synthetic state and metadata indicators until a future API/client SPEC_GAP authorizes an executable dev-only transport.

## Blocked Runtime Behavior

No browser fetch, XMLHttpRequest, WebSocket, EventSource, sendBeacon, production API client, credentials, PHI transport, public API route, listener activation, persistence, audit write, patient message, writeback, or production behavior is authorized.
