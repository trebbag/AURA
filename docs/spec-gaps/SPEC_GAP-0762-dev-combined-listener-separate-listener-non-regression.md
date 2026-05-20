# SPEC_GAP-0762 - Prove separate health and dashboard listeners remain unchanged

## Status
Resolved with Option 1.

## Area / Module
API runtime / dev-only combined health and dashboard metadata listener.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0575-dev-health-listener-human-review-checkpoint.md`
- `docs/spec-gaps/SPEC_GAP-0735-dev-dashboard-listener-human-review-checkpoint.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Target
prove separate health and dashboard listeners remain unchanged.

## Missing Or Conflicting Detail
Prior tranches authorized separate explicit-start localhost listeners for health metadata and dashboard metadata. A combined listener that exposes both already-approved static metadata families needs its own explicit boundary to avoid implying production API readiness or authorization for broader endpoint families.

## Why Codex Cannot Decide
Production/cloud exposure, auth/RBAC enforcement, audit/access-log persistence, database access, API client transport, event/workflow behavior, audit endpoints, detail endpoints, state-changing endpoints, writeback, patient communication, live metrics, clinical behavior, billing behavior, infection-control behavior, AI behavior, and product behavior remain outside the approved source boundary.

## Safe Implementation Fallback
Expose only the 36 `GET /api/v6.1/mXX/health` and 36 `GET /api/v6.1/mXX/dashboard` routes through a separately named explicit-start localhost listener. Return canonical envelopes containing static metadata only. Keep audit, detail, state-changing, and all other routes rejected with PHI-safe errors.

## Recommended Decision Options
1. Option 1: Add a dev-only, explicit-start, localhost-only combined metadata listener for the already-approved health and dashboard metadata families.
2. Option 2: Expose the combined listener through production or cloud paths now. This is blocked pending a later SPEC_GAP.
3. Option 3: Add auth/RBAC enforcement, audit persistence, database access, API client transport, event/workflow behavior, live product state, or broader endpoint families now. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
This tranche may add combined dev-only listener policies, route descriptors, HTTP response metadata helpers, explicit-start listener helpers, local smoke tests, SPEC_GAP records, and build-ledger evidence. It must not expose production or cloud endpoints, auto-start on import, bind to non-localhost addresses, enforce auth/RBAC, authorize actions, deny real actions, create audit records, persist audit/access logs, access databases, perform API client HTTP transport, emit events, consume events, route workflows, call identity systems, call external systems, provision Azure resources, create synthetic patient records, perform writeback, send patient communications, perform clinical decisioning, perform billing/coding/claim actions, perform infection-control decisioning, perform AI behavior, or implement product behavior.
