# SPEC_GAP-0090 - Static Shell OpenAPI Crosslink Metadata

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
OpenAPI operation metadata cross-links for M05, M06, M09, M10, and M12.

## Source artifacts reviewed
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `packages/contracts/src/generated/spec-contracts.json`
- M05, M06, M09, M10, and M12 static shell catalogs

## Missing or conflicting detail
The static shells should show operation traceability without registering handlers or calling endpoints.

## Why Codex cannot decide
Endpoint behavior, request validation, response serialization, auth, audit, and idempotency are separate future decisions.

## Safe implementation fallback
Expose operation IDs as source-trace metadata only.

## Decision options
1. OpenAPI cross-link metadata only.
2. Disabled API handlers.
3. Executable endpoints.

## Recommended option
Option 1.

## Resolution
Adopt option 1. Operation IDs are surfaced only as static metadata; handlers, requests, responses, validation, and product behavior remain disabled.

