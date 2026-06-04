# SPEC_GAP-1229: Integration Architecture Decision

Status: Resolved

## Area

Production readiness queue item 137.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_FHIR_Mapping_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`

## Gap

Integration architecture requires integration order, credential policy, sandbox-first policy, source freshness, error/quarantine handling, privacy guardrails, audit boundaries, and vendor-specific runtime decisions. Current integrations are metadata/synthetic only.

## Decision

Option 1 is selected: integration architecture decision metadata only.

The work may record integration architecture prerequisites and future gates, but it must not call external systems or configure credentials.

## Safe Fallback

Keep integration surfaces as source-backed metadata, synthetic UI labels, and blocked runtime evidence.

## Blocked Runtime Behavior

No credential read, API client creation, external call, FHIR/HL7/X12/payer/device integration, database write, audit write, event emission, event consumption, patient message, writeback, or production behavior is authorized.
