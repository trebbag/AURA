# SPEC_GAP-0035 - M15 CareOps event-name divergence

## Status
Resolved

## Area / module
M15 - AURA CareOps: Care Management Opportunity Engine for TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN

## Source artifacts reviewed
- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/contracts/src/generated/spec-contracts.json`
- `docs/generated/build-ledger.md`

## Missing, ambiguous, or conflicting instruction
The QA specification's M15 "Events and event handlers" section names events such as `cm.candidate_created`, `cm.consent_needed`, `cm.enrolled`, `cm.activity_logged`, `cm.monthly_threshold_met`, `tcm.discharge_detected`, `tcm.contact_completed`, `m15.state_changed`, `m15.exception_detected`, and `m15.human_approval_required`.

The generated contract metadata and the front-end M15 section expose M15 event signals as `careprogram.candidate.created`, `careprogram.consent.obtained`, `careplan.approved`, `monthly.period.opened`, and `careprogram.billing.ready`.

The difference affects future event producers, consumers, telemetry, workflow routing, audit evidence, monthly activity tracking, duplicate-billing controls, TCM workflow orchestration, and tests. The current static shell can safely render source-trace metadata, but it must not implement event behavior until the canonical M15 event names are resolved.

## Why Codex cannot decide
Event names are canonical integration contracts. Choosing one set would affect downstream consumers, event payload tests, workflow workers, audit projections, and external integration semantics. Codex cannot infer whether the QA wording is a legacy name set, a higher-priority correction, or an intended alias set.

## Safety/compliance/product impact
Using the wrong M15 event names could cause care-management consent, enrollment, care-plan approval, monthly-period state, TCM contact tracking, duplicate-billing review, billing-readiness support, or human-approval workflows to be missed, duplicated, or incorrectly audited. This is clinical, billing, and care-management safety-sensitive and must be resolved before event producers, consumers, workflow routing, billing-readiness support, or automation are implemented.

## Safe implementation fallback
Proceed only with static, disabled M15 runtime shell metadata. Do not emit M15 events, consume M15 events, validate M15 event payloads, route workflows from M15 events, activate care programs, capture consent, approve care plans, open monthly service periods, calculate billing readiness, decide duplicate-billing risk, start TCM workflows, send patient communications, or write back to EHR/PM systems.

## Decision options
1. Make the event catalog/generated contract names canonical and update the QA specification to match `careprogram.candidate.created`, `careprogram.consent.obtained`, `careplan.approved`, `monthly.period.opened`, and `careprogram.billing.ready`.
2. Make the QA specification's M15 event names canonical and update the event catalog, generated contracts, front-end references, and tests to match.
3. Define explicit aliases and migration semantics between the two name sets, including producer rules, consumer compatibility, audit projection behavior, and deprecation timing.

## Recommended option
Option 1. Keep the event catalog/generated contract names canonical because they are already indexed and exported as shared metadata, then update the QA specification wording before implementing any M15 event behavior.

## Resolution
Resolved by user decision on 2026-05-17. Option 1 is adopted with additive semantic preservation: generated event catalog and generated contract names are canonical, earlier QA/frontend names are deprecated legacy aliases, and new runtime code must emit and consume canonical events only. Canonical events for this module are `careprogram.candidate.created`, `careprogram.consent.required`, `careprogram.consent.obtained`, `careprogram.enrollment.completed`, `careplan.approved`, `monthly.period.opened`, `careactivity.logged`, `monthly.period.threshold.met`, `careprogram.billing.ready`, `tcm.discharge.detected`, `tcm.contact.attempted`, `tcm.contact.completed`, `careprogram.duplicatebilling.review.required`, `careprogram.state.changed`, `careprogram.exception.detected`, and `careprogram.approval.required`. Legacy aliases may appear only in alias tables, migration documentation, or static-test fixtures. Dual emission is not allowed. Event-driven behavior remains disabled until frontend specification, QA specification, event catalog, generated contracts, module registry, OpenAPI references, tests, and build ledger all use the canonical list.
