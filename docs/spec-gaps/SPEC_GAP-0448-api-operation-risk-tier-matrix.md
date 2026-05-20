# SPEC_GAP-0448 - API operation risk tier matrix

## Status
Resolved with Option 1.

## Area / Module
API runtime / operation risk tier metadata.

## Source Artifacts
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Operations are source-backed, but handler activation risk tiers are not yet reviewable as a static matrix.

## Why Codex Cannot Decide
Risk tiers affect which runtime area requires auth, audit, healthcare safety, billing safety, infection-control, AI, integration, writeback, and workflow review.

## Safe Implementation Fallback
Add deterministic static risk labels and counts. The labels do not authorize execution.

## Recommended Decision Options
1. Option 1: Add metadata-only operation risk tier matrix.
2. Option 2: Use risk tiers to enforce runtime behavior now. This is blocked.
3. Option 3: Defer risk tiers. This leaves future sequencing less reviewable.

## Selected Option
Option 1.

## Implementation Boundary
Risk labels are evidence only and must not route, authorize, deny, score patients, or trigger product behavior.
