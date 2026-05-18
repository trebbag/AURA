# Event Name Canonicalization for M02, M14, M15, and M23

Status: accepted

Decision date: 2026-05-17

Resolved gaps: `SPEC_GAP-0034`, `SPEC_GAP-0035`, `SPEC_GAP-0036`, `SPEC_GAP-0037`

## Decision

The generated event catalog and generated contract naming convention are canonical for M02, M14, M15, and M23. Earlier QA or frontend names are deprecated legacy aliases and must not be emitted or consumed by new runtime code.

Legacy names may appear only in alias tables, migration documentation, or static-test fixtures. New producers emit canonical events only. New consumers subscribe to canonical events only. Frontend runtime behavior renders canonical event names only. Audit stores canonical `event_type` as primary and may store `legacy_event_type` only as metadata if a future migration adapter translates old input. Dual emission is not allowed because runtime behavior has not been implemented yet.

No event-driven behavior for M02, M14, M15, or M23 may be implemented until the frontend specification, QA specification, event catalog, generated contracts, module registry, OpenAPI references, tests, and build ledger all use the canonical event lists below.

## Canonical Events

M02 canonical events:
- `rtls.ping.received`
- `rtls.signal.stale`
- `rtls.signal.restored`
- `location.semantic.updated`
- `staff.zone.changed`
- `room.state.changed`
- `asset.located`
- `asset.state.changed`
- `dwell.threshold.exceeded`

M14 canonical events:
- `infection.screen.completed`
- `direct.rooming.required`
- `cleaning.task.created`
- `cleaning.task.completed`
- `cleaning.contact_time.completed`
- `room.clean.verified`
- `ppe.stock.low`
- `exposure.window.created`
- `exposure.investigation.started`

M15 canonical events:
- `careprogram.candidate.created`
- `careprogram.consent.required`
- `careprogram.consent.obtained`
- `careprogram.enrollment.completed`
- `careplan.approved`
- `monthly.period.opened`
- `careactivity.logged`
- `monthly.period.threshold.met`
- `careprogram.billing.ready`
- `tcm.discharge.detected`
- `tcm.contact.attempted`
- `tcm.contact.completed`
- `careprogram.duplicatebilling.review.required`
- `careprogram.state.changed`
- `careprogram.exception.detected`
- `careprogram.approval.required`

M23 canonical events:
- `ai.task.requested`
- `ai.invocation.started`
- `ai.context.built`
- `ai.output.generated`
- `ai.review.required`
- `ai.output.approved`
- `ai.output.rejected`
- `ai.action.approval.required`
- `ai.tool.call.requested`
- `ai.tool.call.completed`
- `prompt.version.changed`
- `model.drift.detected`
- `model.evaluation.failed`
- `ai.safety.blocked`
- `ai.state.changed`

## Legacy Alias Policy

Deprecated legacy names are documentation-only until a future migration adapter is explicitly specified. They do not authorize runtime alias consumption, dual emission, event routing, payload validation, audit projection, or workflow behavior.

| Module | Legacy names |
| --- | --- |
| M02 | `location.updated`, `room.occupied`, `room.vacated`, `equipment.available`, `equipment.missing`, `rtls.observation.received`, `patient.entered_zone`, `patient.exited_zone`, `dwell.threshold_exceeded` |
| M14 | `infection.screen_positive`, `infection_screen.positive`, `infection.screen.positive`, `direct_rooming.required`, `room.cleaning_required`, `room.cleaning.started`, `room.cleaning.completed`, `room.cleaning_completed`, `contact_time.completed`, `ppe.low_stock`, `ppe.low`, `exposure.investigation_started`, `exposure.investigation.opened` |
| M15 | `caremgmt.opportunity.detected`, `caremgmt.consent.requested`, `caremgmt.enrolled`, `careplan.created`, `rpm.device.assigned`, `rpm.device_assigned`, `tcm.workflow.started`, `caremgmt.duplicate.risk`, `cm.candidate_created`, `cm.consent_needed`, `cm.enrolled`, `cm.activity_logged`, `cm.monthly_threshold_met`, `tcm.discharge_detected`, `tcm.contact_completed`, `m15.state_changed`, `m15.exception_detected`, `m15.human_approval_required` |
| M23 | `ai.requested`, `ai.context_built`, `ai.output_generated`, `ai.review_required`, `ai.output_approved`, `ai.output_rejected`, `ai.eval_failed`, `m23.state_changed`, `m23.human_approval_required` |

## Safety Boundaries

- M02 RTLS events do not declare rooms clean, infection-control ready, clinically complete, or billable.
- M14 `room.clean.verified` is required for infection-control room release.
- M15 `monthly.period.threshold.met` is not billing readiness, and `careprogram.billing.ready` is not final billing or claim submission.
- M23 `ai.output.generated` is draft support only. AI cannot approve itself, execute governed tools, write back, send patient-facing messages, or finalize clinical, billing, infection-control, or other regulated actions without configured human review.
