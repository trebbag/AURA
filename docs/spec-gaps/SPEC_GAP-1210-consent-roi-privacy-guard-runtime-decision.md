# SPEC_GAP-1210: Consent/ROI Privacy Guard Runtime Decision

Status: Resolved

## Area

Production readiness queue item 118.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `AGENTS.md`

## Gap

Consent/ROI privacy guard runtime requires source-of-truth consent status, ROI scope, privacy blocks, exceptions, patient communication rules, audit, tenant scoping, and legal/privacy review. Current UI uses synthetic labels only.

## Decision

Option 1 is selected: consent/ROI privacy guard runtime decision metadata only.

The work may define guard prerequisites, but it must not evaluate live consent or privacy rules.

## Safe Fallback

Keep consent/ROI as display-only or disabled metadata and avoid patient communications.

## Blocked Runtime Behavior

No consent evaluation, ROI enforcement, privacy override, exception execution, patient message, audit persistence, PHI access, EHR/PM call, or production behavior is authorized.
