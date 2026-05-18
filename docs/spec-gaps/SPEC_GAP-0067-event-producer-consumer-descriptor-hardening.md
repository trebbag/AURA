# SPEC_GAP-0067 - Event Producer Consumer Descriptor Hardening

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M04, M25, M26, M34 event producer/consumer metadata.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/events/src/index.mjs`

## Missing or conflicting detail
Producer and consumer registries exist, but future activation prerequisites and forbidden behaviors need explicit hardening.

## Why Codex cannot decide
Producer/consumer metadata could be mistaken for publish/subscribe wiring.

## Safe implementation fallback
Add descriptor-hardening metadata and tests proving registries are static only.

## Decision options
1. Static descriptor hardening only.
2. Synthetic subscription simulator.
3. Executable producers and consumers.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `eventProducerConsumerDescriptorHardening` proves descriptors remain metadata-only and do not publish, subscribe, handle, route, persist, or replay events.
