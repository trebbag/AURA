# SPEC_GAP-0058 - API Request Validation Preview Contract

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M34 Developer Platform, request validation preview.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/spec-gaps/SPEC_GAP-0054-api-runtime-dependency-request-boundary-policy.md`

## Missing or conflicting detail
Live request validation rules and runtime framework integration are not approved.

## Why Codex cannot decide
Live validation can expose request bodies, PHI, auth headers, cookies, or product behavior before security and audit paths are ready.

## Safe implementation fallback
Add a side-effect-free validation preview that checks operation/method/path metadata only and never echoes raw input values.

## Decision options
1. PHI-safe validation preview only.
2. Synthetic request schema validation only.
3. Live runtime request validation.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `previewApiRequestValidation` returns field-path/code metadata only and never calls handlers or validates live requests.
