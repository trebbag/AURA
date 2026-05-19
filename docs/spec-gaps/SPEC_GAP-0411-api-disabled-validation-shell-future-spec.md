# SPEC_GAP-0411 - API disabled validation shell future spec

## Status
Resolved with Option 1.

## Area / Module
Cross-runtime activation decision dossier / runtime-governance metadata.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `packages/contracts/src/index.mjs`
- `packages/runtime-governance/src/runtime-activation-prerequisites.mjs`
- `packages/runtime-governance/src/post-spree277-readiness.mjs`
- `packages/runtime-governance/src/post-spree327-review-packaging.mjs`
- `packages/runtime-governance/src/cross-runtime-decision-dossier.mjs`

## Missing Or Conflicting Detail
The current source artifacts do not authorize executable runtime activation for RBAC/ABAC enforcement, audit persistence, API endpoint runtime, API client transport, event middleware, workflow routing, Azure provisioning, or generated patient-like synthetic records. The needed decision for this tranche is future API disabled validation shell specification boundary as review evidence only.

## Why Codex Cannot Decide
Executable runtime activation can affect authorization, auditability, privacy, clinical safety, billing safety, integration behavior, cloud resources, or patient-like data generation. Codex cannot safely infer these behaviors from metadata-only prerequisites.

## Safe Implementation Fallback
Create static, PHI-safe decision-dossier metadata that records readiness status, remaining blockers, risk labels, dependency labels, future SPEC_GAP requirements, required tests, and forbidden-until-activation behavior. Do not activate runtime behavior.

## Recommended Decision Options
1. Option 1: Decision dossier only. Keep all runtime behavior disabled and use this SPEC_GAP as metadata-only evidence for Spree 403.
2. Option 2: Authorize a narrow executable runtime implementation now. This is not safe because activation details and tests are not yet source-approved.
3. Option 3: Defer the decision with no metadata update. This leaves the future activation order less reviewable.

## Selected Option
Option 1.

## Implementation Boundary
This SPEC_GAP contributes only to the cross-runtime activation decision dossier. It may expose source IDs, counts, risk labels, readiness labels, dependency labels, blocker labels, and future SPEC_GAP labels. It must not implement endpoint handlers, server listeners, network clients, authorization enforcement, denied-action behavior, audit writes, event buses, event replay, dead-letter routing, workflow routing, Azure provisioning, generated patient-like records, database access, writeback, patient communication, clinical decisioning, billing/coding/claim actions, infection-control decisioning, AI behavior, or product behavior.

## Recommendation
Use the dossier to recommend exactly one future lane, `API_DISABLED_RUNTIME_VALIDATION_SHELL`, for later human-approved implementation. The recommendation is non-executable and requires a future explicit SPEC_GAP before implementation.
