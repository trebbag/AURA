# SPEC_GAP-1180: Denied-Action, Break-Glass, and Consent Boundary Decision

Status: Resolved

## Area

Runtime transition checkpoint 89: denied-action, break-glass, and consent/ROI boundary before enforcement.

## Source artifacts

- `AGENTS.md`
- `docs/roadmap/COMMERCIAL_READINESS_MASTER_PLAN.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `docs/spec-gaps/SPEC_GAP-1174-audit-persistence-implementation-decision.md`

## Gap

The data model includes privacy and audit-related labels, but the repo does not define executable denied-action audit writes, break-glass session behavior, consent/ROI evaluation, closure review, escalation policy, or healthcare-safety controls.

## Decision

Option 1 is selected: metadata-only denied-action, break-glass, and consent boundary packet.

Blocked in this tranche: denied-action audit writes, break-glass execution, consent evaluation, ROI enforcement, audit persistence, token validation, live database access, and production behavior.

## Safe fallback

Keep denied-action, break-glass, and consent as review labels only.
