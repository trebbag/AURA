# SPEC_GAP-0438 - API operation family taxonomy

## Status
Resolved with Option 1.

## Area / Module
API runtime / OpenAPI operation taxonomy.

## Source Artifacts
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The OpenAPI inventory contains operation metadata, but it does not classify operations for future handler activation review.

## Why Codex Cannot Decide
Operation family classification affects activation order, risk review, auth, audit, database, event, workflow, and test prerequisites.

## Safe Implementation Fallback
Add deterministic metadata labels only: health/metadata, read, write candidate, workflow candidate, integration candidate, and high-risk candidate. Do not route requests.

## Recommended Decision Options
1. Option 1: Add static operation family labels derived from operation ID, method, path, and module ID.
2. Option 2: Use the taxonomy to route or validate live requests. This is runtime behavior and is not approved.
3. Option 3: Defer taxonomy and keep endpoint activation less reviewable.

## Selected Option
Option 1.

## Implementation Boundary
Taxonomy entries are descriptors only and must not register routes, handlers, middleware, validators, or product workflows.
