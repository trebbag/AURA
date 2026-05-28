# SPEC_GAP-0816 - Security boundary authorization

## Status
Resolved with Option 1.

## Area / Module
API runtime / production metadata listener security boundary.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0815-production-listener-human-review-checkpoint.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Target
authorize a metadata-only security boundary for future production metadata listener review.

## Missing Or Conflicting Detail
The prior production listener decision pack identified 72 source-backed health/dashboard metadata routes as future production candidates, but the repository still lacks approved production security-boundary decisions for host binding, ingress, TLS/certificates, environment configuration, auth/RBAC posture, audit/access-log posture, rate limiting, observability, rollback, disablement, and release-claim boundaries.

## Why Codex Cannot Decide
These controls materially affect security, privacy, healthcare safety, deployment posture, incident response, and commercial readiness. Codex cannot infer them from dev-only localhost listener behavior or generated OpenAPI metadata.

## Safe Implementation Fallback
Add static security-boundary metadata, control matrices, acceptance evidence, PHI-safe validation previews, smoke assertions, and build-ledger evidence only. Keep production/cloud exposure and all runtime security controls blocked until a later explicit activation SPEC_GAP.

## Recommended Decision Options
1. Option 1: Record a metadata-only production metadata listener security-boundary decision pack and keep implementation blocked.
2. Option 2: Implement production listener exposure and security controls now. This is blocked pending a later explicit activation SPEC_GAP and human review.
3. Option 3: Add product behavior, live auth/RBAC, audit/access-log persistence, database access, Azure provisioning, events/workflows, writeback, patient communication, clinical behavior, billing behavior, infection-control behavior, or AI behavior now. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
This tranche may add metadata-only security-boundary exports, host/ingress matrices, auth/audit posture matrices, operational-control matrices, rollback/disablement matrices, acceptance evidence, PHI-safe validation helpers, smoke tests, SPEC_GAP records, generated-control checks, and build-ledger evidence. It must not expose production or cloud endpoints, auto-start on import, bind to non-localhost addresses, terminate TLS, read secrets or certificates, validate live tokens, enforce auth/RBAC, authorize actions, deny real actions, create audit records, persist audit/access logs, evaluate rate limits, emit telemetry, log runtime requests, access databases, perform API client HTTP transport, emit events, consume events, route workflows, call identity systems, call external systems, provision Azure resources, create synthetic patient records, perform writeback, send patient communications, perform clinical decisioning, perform billing/coding/claim actions, perform infection-control decisioning, perform AI behavior, or implement product behavior.
