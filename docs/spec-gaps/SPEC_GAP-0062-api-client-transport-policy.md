# SPEC_GAP-0062 - API Client Transport Policy

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M34 Developer Platform, API client transport.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `packages/api-client/src/index.mjs`

## Missing or conflicting detail
Executable API client transport, auth injection, retry, idempotency, and live envelope parsing are not specified.

## Why Codex cannot decide
A live client could call APIs, move PHI, inject secrets, retry writes, or bypass audit/idempotency policy.

## Safe implementation fallback
Define metadata-only client transport policy with runtime transport disabled.

## Decision options
1. Metadata-only transport policy.
2. Synthetic-only request descriptor builder.
3. Executable HTTP client.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `apiClientTransportPolicy` defines transport boundaries and keeps HTTP, auth injection, retries, idempotency runtime, and product behavior disabled.
