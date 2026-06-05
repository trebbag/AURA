# SPEC_GAP-1238: EHR/PM Writeback Decision

Status: Resolved

## Area

Production readiness queue item 146.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_FHIR_Mapping_v6_1.json`

## Gap

EHR/PM writeback requires approved writeback classes, vendor sandbox policy, human approval, idempotency, rollback, audit persistence, error recovery, and vendor-specific boundaries. Current source artifacts list writeback rules but do not authorize executable writeback.

## Decision

Option 1 is selected: EHR/PM writeback decision metadata only.

The work may define prerequisites and future gates, but it must not write to EHR/PM systems or create writeback clients.

## Safe Fallback

Keep EHR/PM writeback as blocked integration readiness evidence with human-approval requirements.

## Blocked Runtime Behavior

No EHR/PM writeback, vendor API call, writeback client, status/task write, structured intake write, handoff write, database write, audit write, event emission, workflow routing, patient message, clinical/billing finalization, or production behavior is authorized.
