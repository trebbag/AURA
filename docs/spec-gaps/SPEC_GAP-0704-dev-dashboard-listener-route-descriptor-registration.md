# SPEC_GAP-0704 - Register dashboard route descriptors for dev-only listener use

## Status
Resolved with Option 1.

## Area / Module
API runtime / dev-only read-only dashboard metadata listener.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0695-readonly-dashboard-human-review-checkpoint.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Target
register dashboard route descriptors for dev-only listener use.

## Missing Or Conflicting Detail
Spree 648-687 authorized import-only dashboard metadata handlers but explicitly stopped before exposing dashboard routes through any listener. The next safe progression requires a new explicit boundary for local dev-only listener exposure without broadening into production API runtime behavior.

## Why Codex Cannot Decide
Production/cloud exposure, auth/RBAC enforcement, audit/access-log persistence, database access, API client transport, event/workflow behavior, writeback, patient communication, live dashboard metrics, clinical behavior, billing behavior, infection-control behavior, AI behavior, and product behavior remain outside the approved source boundary.

## Safe Implementation Fallback
Expose only the 36 source-backed `GET /api/v6.1/mXX/dashboard` dashboard metadata routes through a separately named explicit-start localhost listener. Return canonical envelopes containing static service metadata only. Keep the health listener unchanged and keep all non-dashboard routes rejected with PHI-safe errors.

## Recommended Decision Options
1. Option 1: Add a dev-only, explicit-start, localhost-only dashboard metadata listener with static metadata responses and smoke coverage.
2. Option 2: Expose dashboard routes through production or cloud listener paths now. This is blocked pending a later SPEC_GAP.
3. Option 3: Add live dashboard metrics, auth/RBAC enforcement, audit persistence, database access, API client transport, event/workflow behavior, or product behavior now. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
This tranche may add dev-only dashboard listener policies, route descriptors, HTTP response metadata helpers, explicit-start listener helpers, local smoke tests, SPEC_GAP records, and build-ledger evidence. It must not expose production or cloud endpoints, auto-start on import, bind to non-localhost addresses, enforce auth/RBAC, authorize actions, deny real actions, create audit records, persist audit/access logs, access databases, perform API client HTTP transport, emit events, consume events, route workflows, call identity systems, call external systems, provision Azure resources, create synthetic patient records, perform writeback, send patient communications, perform clinical decisioning, perform billing/coding/claim actions, perform infection-control decisioning, perform AI behavior, or implement product behavior.
