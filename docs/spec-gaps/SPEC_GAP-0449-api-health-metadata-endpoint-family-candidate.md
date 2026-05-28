# SPEC_GAP-0449 - API health metadata endpoint family candidate

## Status
Resolved with Option 1.

## Area / Module
API runtime / future endpoint family candidate.

## Source Artifacts
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The future first endpoint family needs a source-backed candidate, but no endpoint implementation is authorized.

## Why Codex Cannot Decide
Even low-risk health and metadata endpoints require explicit handler, auth, audit, error, and test decisions before execution.

## Safe Implementation Fallback
Identify read-only health metadata operations as candidates only.

## Recommended Decision Options
1. Option 1: Mark health metadata endpoints as the lowest-risk future candidate family.
2. Option 2: Implement health endpoints now. This is blocked.
3. Option 3: Select a higher-risk write/workflow/integration family first. This is not recommended.

## Selected Option
Option 1.

## Implementation Boundary
Candidate status is not handler implementation and does not start a server or return HTTP responses.
