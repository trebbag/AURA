# SPEC_GAP-0064 - API Client Envelope Parser Preview

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M34 Developer Platform, API client envelope preview.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/spec-gaps/SPEC_GAP-0038-api-response-envelope-divergence.md`
- `docs/spec-gaps/SPEC_GAP-0062-api-client-transport-policy.md`

## Missing or conflicting detail
Live response parsing is not approved.

## Why Codex cannot decide
Parsing live responses could expose PHI, clinical text, billing text, AI output, tokens, or external IDs.

## Safe implementation fallback
Parse synthetic envelope shape metadata only and never echo payload values.

## Decision options
1. Side-effect-free envelope parser preview.
2. Synthetic-only response parser.
3. Live response parser.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `parseApiClientEnvelopePreview` validates envelope field presence only and performs no network or live parsing.
