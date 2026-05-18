# SPEC_GAP-0057 - OpenAPI Route Descriptor Registry

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M34 Developer Platform, OpenAPI route metadata.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `packages/contracts/src/generated/spec-contracts.mjs`

## Missing or conflicting detail
OpenAPI operations are indexed, but no runtime route registry may register handlers yet.

## Why Codex cannot decide
Registering routes could imply executable endpoint behavior and request processing.

## Safe implementation fallback
Export route descriptors generated from existing operation metadata with handler status disabled.

## Decision options
1. Static route descriptor registry only.
2. Register disabled framework route objects.
3. Implement runtime route handlers.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `apiRouteDescriptors` maps operation IDs, methods, paths, and module IDs to disabled handler descriptors only.
