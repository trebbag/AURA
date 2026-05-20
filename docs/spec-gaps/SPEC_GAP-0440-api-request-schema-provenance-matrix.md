# SPEC_GAP-0440 - API request schema provenance matrix

## Status
Resolved with Option 1.

## Area / Module
API runtime / request schema provenance.

## Source Artifacts
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
OpenAPI operation metadata exists, but executable request schemas and live validation behavior are not approved for endpoint handlers.

## Why Codex Cannot Decide
Live schema validation can expose payload decisions, PHI handling, error semantics, and handler behavior that require explicit approval.

## Safe Implementation Fallback
Record operation-to-source labels only through static operation descriptors and decision-pack metadata.

## Recommended Decision Options
1. Option 1: Keep request schema provenance as static metadata.
2. Option 2: Implement runtime schema validation now. This is blocked.
3. Option 3: Omit provenance. This weakens future review.

## Selected Option
Option 1.

## Implementation Boundary
No live request parsing, body validation, header validation, query validation, or payload echo may be implemented.
