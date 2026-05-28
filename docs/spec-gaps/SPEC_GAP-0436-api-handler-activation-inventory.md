# SPEC_GAP-0436 - API handler activation inventory

## Status
Resolved with Option 1.

## Area / Module
API runtime / handler activation decision pack.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0435-api-validation-shell-human-review-checkpoint.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The current sources define disabled API runtime and validation-shell metadata, but they do not authorize endpoint handlers, server listeners, live request validation, auth/RBAC enforcement, audit persistence, idempotency storage, database access, event emission, workflow routing, writeback, or product behavior.

## Why Codex Cannot Decide
Activating handlers would create security, privacy, auditability, clinical, billing, integration, and workflow consequences that are not yet specified.

## Safe Implementation Fallback
Create a static inventory of handler activation prerequisites only. The inventory may expose operation counts, route descriptor counts, dependency labels, source artifacts, forbidden runtime exports, and disabled behavior flags.

## Recommended Decision Options
1. Option 1: Add metadata-only handler activation inventory and keep all runtime behavior disabled.
2. Option 2: Activate endpoint handlers now. This is unsafe without approved auth, audit, persistence, and tests.
3. Option 3: Defer the inventory. This leaves the next API runtime decision less reviewable.

## Selected Option
Option 1.

## Implementation Boundary
No handlers, listeners, live validators, HTTP serializers, auth middleware, audit writes, database clients, events, workflow calls, writeback, or product behavior may be implemented.
