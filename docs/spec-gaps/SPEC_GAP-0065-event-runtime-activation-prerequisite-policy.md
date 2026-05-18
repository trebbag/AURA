# SPEC_GAP-0065 - Event Runtime Activation Prerequisite Policy

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M04 Work, M25 Integrate, M26 Data, M34 Developer Platform.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0041-event-runtime-side-effect-policy.md`

## Missing or conflicting detail
Executable event runtime prerequisites are not yet fully approved.

## Why Codex cannot decide
Event runtime can publish, consume, persist, replay, dead-letter, route workflows, call integrations, or write back.

## Safe implementation fallback
Record activation prerequisites as static metadata only.

## Decision options
1. Metadata-only activation prerequisite policy.
2. Synthetic-only event runtime simulation.
3. Executable event runtime.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `eventRuntimeActivationPrerequisitePolicy` lists future storage, audit, dead-letter, replay, idempotency, safety, and human-review prerequisites.
