# SPEC_GAP-0063 - API Client Request Descriptor Builder

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M34 Developer Platform, side-effect-free API client request metadata.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/spec-gaps/SPEC_GAP-0062-api-client-transport-policy.md`

## Missing or conflicting detail
The repo lacks an executable API client policy, but future packages need operation metadata descriptors.

## Why Codex cannot decide
Sending HTTP requests or injecting auth would be executable client behavior.

## Safe implementation fallback
Build PHI-safe request descriptors from known operation IDs only.

## Decision options
1. Side-effect-free request descriptor builder.
2. Synthetic-only client simulator.
3. Executable API client.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `buildApiClientRequestDescriptor` returns operation/method/path/module labels and never sends network requests or echoes sensitive input.
