# SPEC_GAP-0036 - M02 Flow RTLS event-name divergence

## Status
Open

## Area / module
M02 - AURA Flow RTLS: Clinic Digital Twin and RTLS Fusion Engine

## Source artifacts reviewed
- `AGENTS.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md`
- `docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/contracts/src/generated/spec-contracts.json`
- `docs/generated/build-ledger.md`

## Missing, ambiguous, or conflicting instruction
The M02 frontend normative requirement `FR-M02-07` says to publish `location.updated`, `room.occupied`, `room.vacated`, `equipment.available`, `equipment.missing`, `staff.zone.changed`, and `rtls.signal.stale` events.

The generated contract metadata, module registry, event catalog, and frontend M02 module event signals expose M02 events as `rtls.ping.received`, `location.semantic.updated`, `room.state.changed`, `asset.located`, and `dwell.threshold.exceeded`.

The difference affects future event producers, consumers, telemetry, workflow routing, audit evidence, RTLS replay, room-state projections, staff-location privacy controls, and tests. The current static shell can safely render source-trace metadata and a disabled mock-adapter boundary, but it must not implement event behavior until the canonical M02 event names are resolved.

## Why Codex cannot decide
Event names are canonical integration contracts. Choosing one set would affect downstream consumers, event payload tests, workflow workers, audit projections, and external integration semantics. Codex cannot infer whether `FR-M02-07` is legacy wording, a higher-priority correction, or an intended alias set.

## Safety/compliance/product impact
Using the wrong M02 event names could cause RTLS pings, semantic-location updates, room state, asset location, stale-signal handling, dwell thresholds, or staff-zone changes to be missed, duplicated, incorrectly routed, or incorrectly audited. This is privacy-sensitive and operationally safety-sensitive because M02 can influence flow, InfectionShield, AssetOps, charge-candidate signals, and staff-location governance.

## Safe implementation fallback
Proceed only with static, disabled M02 runtime shell metadata and a disabled mock-adapter contract. Do not emit M02 events, consume M02 events, validate M02 event payloads, replay RTLS events, ingest live pings, normalize location streams, compute semantic location, assign rooms, expose individual staff location, send patient communications, or write back to EHR/PM systems.

## Decision options
1. Make the event catalog/generated contract names canonical and update `FR-M02-07` wording to match `rtls.ping.received`, `location.semantic.updated`, `room.state.changed`, `asset.located`, and `dwell.threshold.exceeded`.
2. Make the `FR-M02-07` names canonical and update the event catalog, generated contracts, module registry, front-end references, and tests to match.
3. Define explicit aliases and migration semantics between the two name sets, including producer rules, consumer compatibility, audit projection behavior, privacy behavior, and deprecation timing.

## Recommended option
Option 1. Keep the event catalog/generated contract names canonical because they are already indexed and exported as shared metadata, then update `FR-M02-07` wording before implementing any M02 event behavior.

## Resolution
Pending user decision.
