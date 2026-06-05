# SPEC_GAP-1232: Records/HIE Retrieval Integration Decision

Status: Resolved

## Area

Production readiness queue item 140.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_FHIR_Mapping_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`

## Gap

Records/HIE retrieval requires source authorization, credential handling, document status policy, freshness rules, retrieval failure handling, privacy controls, audit boundaries, and a no-AI-summary default. Current source artifacts do not authorize retrieval runtime.

## Decision

Option 1 is selected: Records/HIE retrieval integration decision metadata only.

The work may define prerequisites and future gates, but it must not call HIE networks, retrieve documents, persist records, or summarize records.

## Safe Fallback

Keep Records/HIE retrieval as blocked integration readiness evidence with future implementation gates.

## Blocked Runtime Behavior

No HIE call, document retrieval, document persistence, source payload processing, AI summary, database write, audit write, event emission, workflow routing, external call, writeback, clinical/billing action, or production behavior is authorized.
