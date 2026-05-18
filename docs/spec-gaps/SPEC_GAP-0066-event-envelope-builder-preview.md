# SPEC_GAP-0066 - Event Envelope Builder Preview

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M25 Integrate, M26 Data, event envelope metadata.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `docs/spec-gaps/SPEC_GAP-0040-event-payload-validation-failure-policy.md`

## Missing or conflicting detail
Executable event envelope creation and storage are not approved.

## Why Codex cannot decide
Envelope creation could imply event emission, storage, audit projection, replay, or workflow routing.

## Safe implementation fallback
Build side-effect-free envelope previews only.

## Decision options
1. Side-effect-free event envelope preview.
2. Synthetic-only envelope builder.
3. Runtime event envelope builder.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `buildEventEnvelopePreview` returns canonical event metadata and missing field labels without emitting, routing, storing, or echoing payload values.
