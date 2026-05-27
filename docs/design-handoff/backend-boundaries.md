<!-- Generated design handoff from current static shell catalogs and source-trace metadata. Do not treat these docs as runtime behavior authority. -->
# AURA ClinicOS Design Handoff Backend Boundaries

Generated: 2026-05-21

## What Figma Should Not Decide

Figma may define visual hierarchy, layout, responsive behavior, state presentation, component variants, and interaction affordance language. Figma must not decide executable backend behavior. Any decision below requires a source-of-truth spec update, SPEC_GAP resolution, and implementation tests before code changes.

## Auth And Permissions

- Do not decide login flows, identity-provider configuration, Entra/OIDC/SAML behavior, token handling, session rules, password or MFA behavior, caregiver access, break-glass behavior, or role inheritance.
- Do not decide RBAC/ABAC enforcement rules. Current role labels are metadata only.
- Permission-denied designs should be placeholders and must not imply live authorization decisions.

## Database And Data Shape

- Do not decide database tables, columns, keys, indexes, migrations, retention behavior, tenant-isolation rules, or record lifecycles.
- Do not create patient-like records or seed data.
- Mock data must stay synthetic, label-based, and non-PHI.

## Server-Side Validation And API Behavior

- Do not decide request schemas, response schemas, validation rules, endpoint handlers, listener exposure, API client transport, idempotency stores, error codes beyond safe labels, or payload parsing.
- Route and operation IDs may be displayed as source references only.
- Designs should not imply a live backend call unless a future implementation SPEC_GAP authorizes it.

## Audit, Logging, And Observability

- Do not decide audit record shape, access-log persistence, retention/redaction behavior, telemetry pipelines, SIEM integration, observability vendors, or sensitive logging rules.
- In mock data, use `auditRef: not_persisted` and `observability: metadata_only`.

## Clinical, Billing, Payer, And Safety Behavior

- Do not decide diagnosis, orders, medical necessity, coding, charges, claims, payer submission, denial decisions, risk adjustment, infection-control overrides, or care escalation behavior.
- High-risk actions may be shown only as disabled, draft-only, or human-review-required.
- Designs must not pressure patients for payment or imply denial of care.

## AI Behavior

- Do not decide model selection, prompt behavior, RAG retrieval, confidence scoring, hallucination handling, or automated recommendations.
- AI surfaces should be draft-only and human-reviewed unless a future SPEC_GAP explicitly authorizes a narrower behavior.

## Integrations And Writeback

- Do not decide EHR/PM/payer/FHIR/HL7/X12/SMART/RTLS/device integration behavior.
- Do not design writeback as active. Future writeback requires explicit authorization, human review for high-risk classes, auditability, and tests.

## Payment, Commercial, And Release Claims

- Do not imply MVP, pilot, production, clinical, billing, regulatory, or commercial readiness beyond verified static scaffold status.
- Demo language should say "static source-detail scaffold" or "disabled shell" unless runtime behavior is separately implemented and verified.

## Security-Sensitive Behavior

- Do not show secrets, credentials, tokens, private keys, external IDs, real system names, live URLs, certificate material, or production configuration.
- Do not decide Azure resources, cloud networking, TLS/certificate handling, Key Vault, SIEM, backup/restore, downtime activation, or incident response execution.

## Safe Design Inputs

Designers may use:

- Module IDs and names.
- Screen IDs and route paths.
- Operation IDs, event names, RBAC labels, and test IDs as source references.
- Synthetic counts and labels.
- Disabled-state flags and future SPEC_GAP labels.
- Non-sensitive status labels such as `source_metadata_only`, `runtime_behavior_disabled`, `human_review_required`, `not_persisted`, and `metadata_only_not_enforced`.

## Current Synthetic Handoff Bridge Boundary

The M07-to-M16/M17 bridge is front-end-only and synthetic. Figma may organize the visual handoff experience, but must not decide or imply:

- rooming completion, vitals recording, screening, standing-order execution, telehealth pre-rooming, or red-flag triage;
- handoff acknowledgement, finalization, publication, EHR/PM writeback, patient messaging, workflow routing, event emission, or audit/access-log persistence;
- NP decision support, diagnosis, orders, chart review completion, supervision review, medical-necessity decisions, coding, charges, claims, denial decisions, or infection-control overrides;
- backend data model, endpoint handlers, server actions, RBAC/ABAC enforcement, identity integration, audit schema, persistence, API client transport, or AI-generated handoff content.

The only allowed bridge values are PHI-safe labels such as `Synthetic Visit A`, `readiness_yellow`, `draft_only`, `human_review_required`, source IDs, module/screen/route IDs, disabled-action labels, and `auditRef: not_persisted`.
## Current M16/M17 Synthetic Workbench Boundary

The M16 and M17 synthetic workbenches are also front-end-only and synthetic. Figma may improve their layout and visual hierarchy, but must not decide or imply:

- M16 rooming completion, vitals recording, screening completion, standing-order execution, telehealth identity verification, emergency/location verification, red-flag triage, handoff finalization, writeback, patient messaging, workflow routing, event emission, or audit/access-log persistence.
- M17 NP decision support, diagnosis, treatment plan decisions, order placement, prompt acknowledgement, encounter support completion, clinical agenda generation, chart review completion, supervision review routing, medical-director review, medical-necessity decisions, coding, charges, claims, denial decisions, infection-control overrides, writeback, audit/access-log persistence, workflow routing, event emission, or AI-generated output.
- Backend endpoints, server actions, database schema, persisted rooming session state, persisted encounter state, live auth/RBAC/ABAC enforcement, identity integration, audit schema, EHR/PM/payer integration, or API client transport.

Allowed M16/M17 values remain PHI-safe labels only: `Synthetic Visit A`, `Synthetic Visit Type 01`, `MA Pod 1`, `NP Owner`, `readiness_yellow`, `source_metadata_only`, `draft_only`, `human_review_required`, module IDs, screen IDs, route paths, operation/event/test references, disabled-action labels, and `auditRef: not_persisted`.

## First End-to-End Synthetic Workflow Boundary

The shared M07/M16/M17 workflow rail is route continuity, not workflow execution. Figma may improve the visual model for moving from PreVisit to Rooming to NP review, but must not imply:

- persisted cross-route state;
- task routing, assignment, escalation, completion, or SLA behavior;
- live auth/RBAC/ABAC enforcement;
- audit/access-log creation or persistence;
- backend API, server action, database, API client, event, workflow engine, EHR/PM, payer, RTLS, or cloud integration behavior;
- rooming completion, vitals recording, screening, standing-order execution, handoff finalization, NP decision support, diagnosis, orders, coding, charges, claims, medical-necessity decisions, denial decisions, infection-control automation, patient messaging, writeback, AI-generated output, or product readiness.

Allowed workflow rail values are route paths, module IDs, screen IDs, phase labels, synthetic visit labels, milestone labels, disabled-action labels, and safety-boundary flags only.
