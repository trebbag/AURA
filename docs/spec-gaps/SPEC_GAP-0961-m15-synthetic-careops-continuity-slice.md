# SPEC_GAP-0961: M15 Synthetic CareOps Continuity Slice

## Status

Resolved - Option 1 selected.

## Area / Module

- Module: M15 - AURA CareOps
- Screens:
  - M15-S01 - CareOps eligibility registry
  - M15-S02 - TCM command flow
  - M15-S03 - CCM/APCM enrollment panel
  - M15-S04 - RPM device board
  - M15-S05 - Care plan builder
- Routes:
  - `/app/m15/careops-eligibility-registry`
  - `/app/m15/tcm-command-flow`
  - `/app/m15/ccm-apcm-enrollment-panel`
  - `/app/m15/rpm-device-board`
  - `/app/m15/care-plan-builder`

## Source Artifacts

- `AGENTS.md`
- `docs/generated/spec-index.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `apps/web/src/careops-shells.mjs`
- `apps/web/src/synthetic-clinic-day-readiness.mjs`

## Missing Or Conflicting Detail

M15 has source-backed route, screen, OpenAPI, event, RBAC, database-object, and test-reference metadata, but executable CareOps behavior is not yet authorized. The sources do not yet define safe runtime rules for eligibility detection, program activation, consent capture, care-plan approval, monthly service-period tracking, time threshold tracking, billing readiness, duplicate-billing review, TCM workflow execution, RPM device assignment, patient outreach, audit persistence, RBAC enforcement, workflow routing, writeback, or live API access.

## Why Codex Cannot Decide

CareOps behavior touches clinical appropriateness, patient consent, payer coverage, care-management enrollment, time/activity tracking, billing readiness, duplicate-billing controls, patient outreach, and auditability. Implementing executable behavior without explicit source rules would risk inventing clinical, billing, consent, outreach, or compliance behavior.

## Safe Implementation Fallback

Implement a local, browser-visible synthetic CareOps continuity surface only. The slice may show source-backed M15 routes, synthetic opportunity/readiness labels, owner-role labels, blocker labels, source references, disabled-action labels, PHI-safe state labels, and route-to-route context. It must not detect eligibility, activate programs, enroll anyone, capture consent, approve or create real care plans, open monthly periods, track activity/time, calculate billing readiness, clear duplicate-billing risk, start TCM workflows, assign RPM devices, route care-management tasks, send outreach, call APIs, persist audit, write to databases, emit events, write back, or implement product behavior.

## Decision Options

1. **Synthetic CareOps continuity slice only.** Add local synthetic UI and validation evidence for the five M15 routes. Keep all runtime, clinical, billing, consent, outreach, audit, persistence, and writeback behavior disabled.
2. Implement CareOps runtime behavior for one program lane. This is not safe without detailed source rules for consent, coverage, clinical review, monthly tracking, audit, RBAC, and billing boundaries.
3. Leave M15 as generic static shells. This is safe but does not advance the product-facing clinic-day workflow.

## Recommended Option

Option 1. This gives stakeholders and designers a reviewable CareOps continuity surface connected to the clinic-day workflow while preserving the healthcare, billing, consent, outreach, and runtime safety boundaries.

## Resolution

Option 1 is selected for this tranche. M15 may become a synthetic, local, non-persistent CareOps continuity surface across the five existing source-backed routes. All executable CareOps behavior remains blocked until a later explicit SPEC_GAP authorizes the exact runtime behavior, safety controls, tests, audit/RBAC requirements, and human-review model.
