# SPEC_GAP-0034 - M14 InfectionShield event-name divergence

## Status
Resolved

## Area / module
M14 - AURA InfectionShield: Outpatient Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools

## Source artifacts reviewed
- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/contracts/src/generated/spec-contracts.json`
- `docs/generated/build-ledger.md`

## Missing, ambiguous, or conflicting instruction
The QA specification's M14 "Events and event handlers" section names several events such as `infection.screen_positive`, `direct_rooming.required`, `room.cleaning_required`, `room.cleaning_completed`, `contact_time.completed`, `ppe.low_stock`, and `exposure.investigation_started`.

The generated contract metadata and the front-end M14 section expose M14 event signals as `infection.screen.completed`, `direct.rooming.required`, `cleaning.task.created`, `room.clean.verified`, and `exposure.window.created`.

The difference affects future event producers, consumers, telemetry, workflow routing, audit evidence, and tests. The current static shell can safely render source-trace metadata, but it must not implement event behavior until the canonical M14 event names are resolved.

## Why Codex cannot decide
Event names are canonical integration contracts. Choosing one set would affect downstream consumers, event payload tests, workflow workers, audit projections, and external integration semantics. Codex cannot infer whether the QA wording is a legacy name set, a higher-priority correction, or an intended alias set.

## Safety/compliance/product impact
Using the wrong M14 event names could cause infection-control tasks, room-cleaning state, direct-rooming signals, PPE alerts, or exposure investigations to be missed, duplicated, or incorrectly audited. This is healthcare-safety-sensitive and must be resolved before event producers, consumers, room-release workflows, exposure reconstruction, or automation are implemented.

## Safe implementation fallback
Proceed only with static, disabled M14 runtime shell metadata. Do not emit M14 events, consume M14 events, validate M14 event payloads, route workflows from M14 events, update room/equipment/PPE state, reconstruct exposure windows, send patient instructions, or write back to EHR/PM systems.

## Decision options
1. Make the event catalog/generated contract names canonical and update the QA specification to match `infection.screen.completed`, `direct.rooming.required`, `cleaning.task.created`, `room.clean.verified`, and `exposure.window.created`.
2. Make the QA specification's M14 event names canonical and update the event catalog, generated contracts, front-end references, and tests to match.
3. Define explicit aliases and migration semantics between the two name sets, including producer rules, consumer compatibility, audit projection behavior, and deprecation timing.

## Recommended option
Option 1. Keep the event catalog/generated contract names canonical because they are already indexed and exported as shared metadata, then update the QA specification wording before implementing any M14 event behavior.

## Resolution
Resolved by user decision on 2026-05-17. Option 1 is adopted with additive semantic preservation: generated event catalog and generated contract names are canonical, earlier QA/frontend names are deprecated legacy aliases, and new runtime code must emit and consume canonical events only. Canonical events for this module are `infection.screen.completed`, `direct.rooming.required`, `cleaning.task.created`, `cleaning.task.completed`, `cleaning.contact_time.completed`, `room.clean.verified`, `ppe.stock.low`, `exposure.window.created`, and `exposure.investigation.started`. Legacy aliases may appear only in alias tables, migration documentation, or static-test fixtures. Dual emission is not allowed. Event-driven behavior remains disabled until frontend specification, QA specification, event catalog, generated contracts, module registry, OpenAPI references, tests, and build ledger all use the canonical list.
