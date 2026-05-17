# SPEC_GAP-0038: API Response Envelope Divergence

Status: resolved

Area/module: Cross-module API contract foundation

Source artifacts:

- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json`
- `docs/generated/build-ledger.md`

Missing or conflicting detail:

- The QA-controlled technical specification defines the required API response envelope with `requestId`, `tenantId`, `data`, `warnings`, `errors`, `auditRef`, and `permissions`.
- The OpenAPI contract defines `SuccessEnvelope` with `data`, `audit`, and `validation`.
- The OpenAPI contract defines `ErrorEnvelope` with `error` and `audit`.
- The OpenAPI contract description says all operations use standard envelopes, but the field-level envelope shape does not match the higher-priority QA-controlled technical specification.

Why Codex cannot decide:

Endpoint handlers, request validation, response serialization, contract tests, generated clients, audit references, permission hints, and error handling all depend on a single canonical response envelope. Choosing either envelope shape, merging both shapes, or creating adapter behavior would invent API behavior and could make future clients or tests incompatible with the accepted source of truth.

Safety/compliance/product impact:

API envelopes carry tenant context, audit references, validation status, error details, warnings, and permission metadata. Implementing handlers against the wrong envelope could weaken auditability, confuse RBAC/permission rendering, hide validation failures, or misrepresent API readiness for clinical, billing, infection-control, AI, patient-communication, and EHR/PM writeback surfaces.

Safe implementation fallback:

Do not implement API endpoint handlers, request validators, response serializers, generated clients, authorization enforcement, audit persistence, or product behavior from the affected envelope until this divergence is resolved. It is safe to add metadata-only API contract readiness reports and tests that confirm operations remain source-traceable and that handler implementation remains blocked.

Recommended decision options:

1. Make the QA-controlled technical specification envelope canonical and update OpenAPI `SuccessEnvelope` and `ErrorEnvelope` to match `requestId`, `tenantId`, `data`, `warnings`, `errors`, `auditRef`, and `permissions`.
2. Make the OpenAPI `SuccessEnvelope` and `ErrorEnvelope` schemas canonical and update the QA-controlled technical specification envelope section to match `data`, `audit`, `validation`, and `error`.
3. Define a versioned compatibility envelope that explicitly maps both shapes, then regenerate OpenAPI, contracts, clients, and tests from that resolved schema.

Recommended option:

Option 1, because `AGENTS.md` ranks the QA-controlled technical specification above OpenAPI. The OpenAPI artifact should then be regenerated or patched so handler stubs, contract tests, generated clients, audit references, permission metadata, and error serialization have one source-backed envelope.

Resolution:

Resolved with option 1 on 2026-05-16. The OpenAPI `SuccessEnvelope` and `ErrorEnvelope` schemas were updated to match the higher-priority QA-controlled technical specification response envelope fields: `requestId`, `tenantId`, `data`, `warnings`, `errors`, `auditRef`, and `permissions`.

This resolution removes the envelope-shape blocker only. It does not implement endpoint handlers, request validation, runtime response serialization, generated clients, authorization enforcement, RBAC evaluators, audit persistence, database access, event emission, workflow routing, clinical behavior, billing behavior, infection-control behavior, AI behavior, EHR/PM writeback, or payer integrations.
