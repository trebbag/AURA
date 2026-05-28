# SPEC_GAP-0869 - No Secret Or Certificate Read Proof

## Status
Resolved with Option 1.

## Area / Module
API runtime / production metadata listener activation readiness.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0855-production-metadata-listener-human-review-checkpoint.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Target
no secret or certificate read proof for the future production metadata listener activation review.

## Missing Or Conflicting Detail
The Spree 808-847 security-boundary tranche defined production metadata listener security controls as metadata only, but the repository still lacks an approved executable activation decision for production listener startup, non-localhost binding, TLS/certificate handling, live token validation, RBAC/ABAC enforcement, audit/access-log persistence, rate-limit evaluation, telemetry, database access, API-client transport, event/workflow side effects, writeback, patient communication, or product behavior.

## Why Codex Cannot Decide
Executable production exposure changes the security, privacy, deployment, observability, incident-response, and healthcare-safety posture of AURA ClinicOS. Codex cannot infer these controls from dev-only localhost listeners, generated OpenAPI metadata, or prior non-executable decision packs.

## Safe Implementation Fallback
Add static activation-readiness metadata, checklist evidence, environment readiness labels, security-control readiness labels, acceptance criteria evidence, PHI-safe validation previews, smoke assertions, build-ledger evidence, and PR packaging only. Keep all production listener activation behavior blocked until a later explicit activation SPEC_GAP is approved.

## Recommended Decision Options
1. Option 1: Record metadata-only production metadata listener activation-readiness evidence and keep runtime activation blocked.
2. Option 2: Implement executable production metadata listener startup now. This is blocked pending a later explicit activation SPEC_GAP and human review.
3. Option 3: Add production/cloud exposure, non-localhost binding, TLS/certificate reads, live auth/RBAC, audit/access-log persistence, database/API-client/event/workflow/writeback behavior, patient communication, clinical behavior, billing behavior, infection-control behavior, AI behavior, or product behavior now. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
This tranche may add metadata-only activation-readiness exports, environment readiness matrices, security-control readiness matrices, acceptance criteria matrices, PHI-safe validation helpers, smoke tests, SPEC_GAP records, generated-control checks, build-ledger evidence, and PR evidence. It must not expose production or cloud endpoints, auto-start on import, bind to non-localhost addresses, terminate TLS, read secrets or certificates, validate live tokens, enforce auth/RBAC, authorize actions, deny real actions, create audit records, persist audit/access logs, evaluate rate limits, emit telemetry, log runtime requests, access databases, perform API client HTTP transport, emit events, consume events, replay events, create dead letters, route workflows, call identity systems, call external systems, provision Azure resources, create synthetic patient records, perform writeback, send patient communications, perform clinical decisioning, perform billing/coding/claim actions, perform infection-control decisioning, perform AI behavior, or implement product behavior.
