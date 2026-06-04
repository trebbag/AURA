# SPEC_GAP-1230: SMART/FHIR Read-Only Integration Decision

Status: Resolved

## Area

Production readiness queue item 138.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_FHIR_Mapping_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`

## Gap

SMART/FHIR read-only integration requires launch context, patient/encounter scopes, token handling, refresh policy, safe failure states, privacy review, audit boundaries, and sandbox/vendor setup. Current FHIR content is mapping metadata only.

## Decision

Option 1 is selected: SMART/FHIR read-only integration decision metadata only.

The work may define SMART/FHIR prerequisites and future gates, but it must not launch SMART apps, request scopes, validate tokens, or call FHIR endpoints.

## Safe Fallback

Keep SMART/FHIR references as design/runtime-boundary metadata and blocked integration evidence.

## Blocked Runtime Behavior

No SMART launch, OAuth scope request, token validation, refresh token handling, FHIR patient/encounter read, external API call, PHI read, database write, audit write, event emission, writeback, patient message, clinical/billing action, or production behavior is authorized.
