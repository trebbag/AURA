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

## Current M11 RevCycle Product UI Boundary

The M11 RevCycle product UI is front-end-only and synthetic. Figma may improve its visual hierarchy and usability, but must not decide or imply:

- live eligibility checks, eligibility decisioning, benefit verification, payer calls, payer notice decisioning, estimate calculation, estimate generation, GFE generation, patient payment collection, payment-plan creation, financial-assistance routing, assistance approval, charge finalization, code finalization, claim submission, collections pressure, denial of care, audit/access-log persistence, workflow routing, event emission, API calls, database writes, EHR/PM writeback, patient messaging, AI execution, clinical decisions, billing decisions, coding decisions, claim actions, medical-necessity decisions, or product readiness.
- backend endpoint handlers, server actions, database schema, persisted revenue state, live auth/RBAC/ABAC enforcement, identity integration, audit schema, payer/EHR/PM integration, API client transport, or payment processor integration.

Allowed M11 values remain PHI-safe labels only: `Synthetic Patient A`, visit type labels, `RevCycle Lead`, `FrontDesk Lead`, `Revenue Analyst`, `MA Pod 1`, `NP Owner`, readiness labels, revenue lane labels, source status labels, module IDs, screen IDs, route paths, operation/event/test references, disabled-action labels, and `auditRef: not_persisted`.

## Current M12 Auth Product UI Boundary

The M12 Auth product UI is front-end-only and synthetic. Figma may improve its visual hierarchy and usability, but must not decide or imply:

- live payer-rule evaluation, authorization submission, payer decision ingestion, referral routing, medical-necessity checking, medical-necessity determination, denial rule update, denial decisioning, claim submission, appeal execution, payer calls, denial of care, audit/access-log persistence, workflow routing, event emission, API calls, database writes, EHR/PM writeback, patient messaging, AI execution, clinical decisions, billing decisions, coding decisions, claim actions, infection-control decisions, or product readiness.
- backend endpoint handlers, server actions, database schema, persisted Auth state, live auth/RBAC/ABAC enforcement, identity integration, audit schema, payer/EHR/PM integration, API client transport, clearinghouse integration, or payer portal integration.

Allowed M12 values remain PHI-safe labels only: `Synthetic Patient A`, visit type labels, `Auth Review Lead`, `Referral Coordinator`, `Payer Rules Lead`, `MA Pod 1`, `NP Owner`, readiness labels, Auth lane labels, source status labels, module IDs, screen IDs, route paths, operation/event/test references, disabled-action labels, and `auditRef: not_persisted`.

## Current M13 QualityGuard Product UI Boundary

The M13 QualityGuard product UI is front-end-only and synthetic. Figma may improve its visual hierarchy and usability, but must not decide or imply:

- live measure evaluation, HEDIS/STARS determination, care-gap classification, care-gap closure, exclusion recording, declination recording, measure publishing, quality score calculation, registry export, quality report submission, quality outreach, standing-order detection, clinical appropriateness determination, audit/access-log persistence, workflow routing, event emission, API calls, database writes, EHR/PM writeback, patient messaging, AI execution, clinical decisions, billing decisions, coding decisions, claim actions, infection-control decisions, or product readiness.
- backend endpoint handlers, server actions, database schema, persisted quality state, live auth/RBAC/ABAC enforcement, identity integration, audit schema, payer/EHR/PM integration, API client transport, quality registry integration, or reporting integration.

Allowed M13 values remain PHI-safe labels only: `Synthetic Patient A`, visit type labels, `Quality Lead`, `Quality Analyst`, `Population Health Lead`, `MA Pod 1`, `NP Owner`, readiness labels, quality lane labels, source status labels, measure context labels, care-gap review labels, exclusion placeholder labels, trend labels, module IDs, screen IDs, route paths, operation/event/test references, disabled-action labels, and `auditRef: not_persisted`.

## Current M15 CareOps Product UI Boundary

The M15 CareOps product UI is front-end-only and synthetic. Figma may improve its visual hierarchy and usability, but must not decide or imply:

- live care-management eligibility detection, clinical appropriateness determination, payer coverage determination, program activation, care-management enrollment, consent capture, care-plan creation, care-plan approval, monthly service-period opening, monthly activity tracking, time threshold tracking, billing readiness calculation, duplicate billing clearance, TCM workflow start, RPM device assignment, care-management task routing, patient outreach, audit/access-log persistence, workflow routing, event emission, API calls, database writes, EHR/PM writeback, patient messaging, AI execution, clinical decisions, billing decisions, coding decisions, claim actions, infection-control decisions, or product readiness.
- backend endpoint handlers, server actions, database schema, persisted care-management state, live auth/RBAC/ABAC enforcement, identity integration, audit schema, payer/EHR/PM integration, API client transport, care-management platform integration, device integration, or outreach integration.

Allowed M15 values remain PHI-safe labels only: `Synthetic Patient A`, service mix labels, `RN care manager`, `Care manager`, `MA Pod 1`, `NP Owner`, readiness labels, CareOps lane labels, program opportunity labels, consent readiness labels, draft care-plan labels, monthly activity boundary labels, duplicate billing review labels, module IDs, screen IDs, route paths, operation/event/test references, disabled-action labels, and `auditRef: not_persisted`.

## Current M21 Charge Integrity Product UI Boundary

The M21 Charge Integrity product UI is front-end-only and synthetic. Figma may improve its visual hierarchy and usability, but must not decide or imply:

- live claim-readiness scoring, charge candidate creation, charge creation, documentation hold creation, coding review completion, code finalization, charge finalization, medical-necessity determination, medical-necessity finalization, risk-adjustment evidence evaluation, risk-adjustment finalization, denial root-cause logging, denial rule update, appeal submission, claim submission, payer submission, payer calls, collections pressure, denial of care, audit/access-log persistence, workflow routing, event emission, API calls, database writes, EHR/PM writeback, patient messaging, AI execution, clinical decisions, billing decisions, coding decisions, claim actions, infection-control decisions, or product readiness.
- backend endpoint handlers, server actions, database schema, persisted Charge Integrity state, live auth/RBAC/ABAC enforcement, identity integration, audit schema, payer/EHR/PM integration, API client transport, clearinghouse integration, or payer portal integration.

Allowed M21 values remain PHI-safe labels only: `Synthetic Patient A`, review type labels, `Revenue integrity specialist`, `Billing lead`, `MA Pod 1`, `NP Owner`, readiness labels, Charge Integrity lane labels, candidate source labels, documentation support labels, coding boundary labels, medical-necessity boundary labels, risk-evidence labels, denial-learning labels, module IDs, screen IDs, route paths, operation/event/test references, disabled-action labels, and `auditRef: not_persisted`.

## Current M33 Value Studio Product UI Boundary

The M33 Value Studio product UI is front-end-only and synthetic. Figma may improve its visual hierarchy and usability, but must not decide or imply:

- live contract import, value-based contract mutation, contract performance calculation, payer performance calculation, Stars/HEDIS evaluation, quality measure publication, quality gap closure, quality score calculation, risk adjustment action, risk adjustment finalization, diagnosis conclusion, attribution update, roster import, payer calls, payer export, payer submission, incentive modeling, incentive determination, incentive approval, financial decisioning, analytics computation, audit/access-log persistence, workflow routing, event emission, API calls, database writes, EHR/PM writeback, patient messaging, AI execution, clinical decisions, billing decisions, coding decisions, claim actions, infection-control decisions, or product readiness.
- backend endpoint handlers, server actions, database schema, persisted Value Studio state, live auth/RBAC/ABAC enforcement, identity integration, audit schema, payer/EHR/PM integration, API client transport, quality registry integration, analytics warehouse integration, clearinghouse integration, or payer portal integration.

Allowed M33 values remain PHI-safe labels only: `Synthetic Patient A`, review type labels, `Value contract lead`, `Quality performance lead`, `Risk review lead`, `Payer attribution lead`, `MA Pod 1`, `NP Owner`, readiness labels, Value Studio lane labels, contract performance labels, Stars/HEDIS labels, risk-evidence labels, attribution labels, incentive opportunity labels, payer reporting boundary labels, module IDs, screen IDs, route paths, operation/event/test references, disabled-action labels, and `auditRef: not_persisted`.

## Current M19 Command Center Product UI Boundary

The M19 Command Center product UI is front-end-only and synthetic. Figma may improve its visual hierarchy and usability, but must not decide or imply:

- live RTLS ingestion, staff-location tracking, room-location tracking, delay prediction, wait-time calculation, optimization recommendation, intervention approval, sequence changes, schedule mutation, staff load updates, staff rebalance, room assignment, telehealth conversion, wait-time messaging, bottleneck root-cause computation, incident opening, defect creation, Level 5 autopilot execution, rollback activation, telemetry, audit/access-log persistence, workflow routing, event emission, API calls, database writes, EHR/PM writeback, patient messaging, AI execution, clinical decisions, billing decisions, coding decisions, claim actions, infection-control room release, or product readiness.
- backend endpoint handlers, server actions, database schema, persisted Command Center state, live auth/RBAC/ABAC enforcement, identity integration, audit schema, RTLS integration, schedule integration, workflow engine integration, EHR/PM integration, API client transport, or event bus integration.

Allowed M19 values remain PHI-safe labels only: `Synthetic Patient A`, review type labels, `Flow Captain`, `MA Lead`, `Clinic Manager`, `Operations Executive`, `NP Pod 1`, `MA Pod 1`, readiness labels, Command Center lane labels, schedule pressure labels, room-state labels, staff-load labels, bottleneck labels, intervention boundary labels, autopilot governance labels, module IDs, screen IDs, route paths, operation/event/test references, disabled-action labels, and `auditRef: not_persisted`.

## Current M14 InfectionShield Product UI Boundary

The M14 InfectionShield product UI is front-end-only and synthetic. Figma may improve its visual hierarchy and usability, but must not decide or imply:

- live infection-risk screening, direct-rooming decisioning, telehealth conversion, room assignment, room release, cleaning task creation, clean-state verification, contact-time timer behavior, PPE confirmation, PPE inventory mutation, equipment cleaning records, exposure reconstruction, exposure-window calculation, exposure finding publication, staff-location analytics, patient arrival instructions, infection-control policy overrides, audit/access-log persistence, workflow routing, event emission, API calls, database writes, RTLS ingestion, EHR/PM writeback, patient messaging, AI execution, clinical decisions, billing decisions, coding decisions, claim actions, autonomous infection-control actions, or product readiness.
- backend endpoint handlers, server actions, database schema, persisted InfectionShield state, live auth/RBAC/ABAC enforcement, identity integration, audit schema, RTLS integration, room/EVS integration, EHR/PM integration, API client transport, or event bus integration.

Allowed M14 values remain PHI-safe labels only: `Synthetic Patient A`, visit type labels, `EVS / cleaning staff`, `MA Pod 2`, `infection-control lead`, readiness labels, InfectionShield lane labels, room safety labels, PPE labels, cleaning labels, exposure labels, equipment labels, source status labels, module IDs, screen IDs, route paths, operation/event/test references, disabled-action labels, and `auditRef: not_persisted`.

## Current M02 Flow RTLS Product UI Boundary

The M02 Flow RTLS product UI is front-end-only and synthetic. Figma may improve its visual hierarchy and usability, but must not decide or imply:

- live RTLS ingestion, vendor RTLS adapter calls, Azure IoT Hub calls, edge gateway reads, event buffering or replay, generated location pings, location ping normalization, semantic-location computation, room-state computation, asset-state computation, dwell-interval computation, flow-signal computation, location event publication, live device reads, patient tracking, individual staff lookup, staff productivity scoring, room assignment, optimizer room assignment, InfectionShield override, audit/access-log persistence, workflow routing, event emission, API calls, database writes, EHR/PM writeback, patient messaging, AI execution, clinical decisions, billing decisions, coding decisions, claim actions, infection-control room release, or product readiness.
- backend endpoint handlers, server actions, database schema, persisted Flow RTLS state, live auth/RBAC/ABAC enforcement, identity integration, audit schema, RTLS vendor integration, Azure IoT Hub integration, edge gateway integration, FHIR Location integration, event bus integration, workflow engine integration, EHR/PM integration, or API client transport.

Allowed M02 values remain PHI-safe labels only: `Synthetic Patient A`, visit type labels, `Flow Captain`, `MA Lead`, `Operations Manager`, `RTLS Administrator`, `NP Pod 1`, readiness labels, Flow RTLS lane labels, zone labels, map labels, anchor-health labels, confidence labels, asset-proximity labels, room-state labels, dwell labels, flow-signal labels, module IDs, screen IDs, route paths, operation/event/test references, disabled-action labels, and `auditRef: not_persisted`.
## M20 AssetOps Backend Boundaries

Figma and frontend review should not decide or imply executable AssetOps backend behavior.

Out of scope until separately specified:
- asset assignment;
- par-level updates;
- EVS turnover routing;
- equipment cleaning verification;
- maintenance task creation;
- inventory level mutation;
- room capability update;
- room release;
- infection-control room release;
- equipment use recording;
- charge evidence creation or charge finalization;
- RTLS ingestion;
- inventory system calls;
- Azure IoT Hub or edge gateway calls;
- event publication or replay;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- payer calls;
- patient messaging;
- AI execution.

The M20 UI may show synthetic labels for rooms, assets, supplies, cleaning, maintenance, inventory, and charge-evidence review only. These labels are local in-memory display context and are not authoritative operational state.

## M35 Resilience Backend Boundaries

Figma and frontend review should not decide or imply executable Security Operations, incident response, business continuity, downtime, backup, restore, vulnerability, secret, audit, or deployment behavior.

Out of scope until separately specified:
- incident creation or update;
- downtime activation or end;
- backup execution;
- restore execution;
- recovery drill execution;
- vulnerability routing;
- secret rotation;
- audit evidence export;
- support ticket creation;
- SIEM integration calls;
- Azure Monitor calls;
- Key Vault calls;
- identity or Entra log reads;
- security policy mutation;
- infrastructure deployment;
- event publication or replay;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- payer calls;
- patient messaging;
- AI execution;
- downtime safety override.

The M35 UI may show synthetic labels for system health, incidents, downtime playbooks, backups, restore tests, vulnerabilities, secret rotation, audit evidence, and recovery drills only. These labels are local in-memory display context and are not authoritative security, downtime, audit, continuity, or compliance state.

## M18 Patient Concierge Backend Boundaries

Figma and frontend review should not decide or imply executable Patient Concierge, patient messaging, campaign, digital form, wait-board, financial-message, portal, payment, payer, or engagement workflow behavior.

Out of scope until separately specified:
- patient message sending;
- patient reply processing;
- SMS/web campaign launch;
- digital form completion;
- structured intake writeback;
- wait update sending;
- financial message sending;
- payment or collections messaging;
- patient portal calls;
- payment system calls;
- payer calls;
- preference mutation;
- digital barrier workflow routing;
- AI-generated patient content;
- event publication or replay;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- clinical, billing, coding, claim, order, or medical-necessity decisions.

The M18 UI may show synthetic labels for inbox review, campaign drafts, digital forms, wait-board readiness, preferences, digital access support, and financial-message safety only. These labels are local in-memory display context and are not authoritative communication, consent, payment, patient access, or billing state.

## M27 Hybrid Care Backend Boundaries

Figma and frontend review should not decide or imply executable VirtualCare, telehealth, RPM/RTM, remote escalation, device onboarding, patient instruction, device-platform, message, clinical escalation, or remote-monitoring workflow behavior.

Out of scope until separately specified:
- telehealth launch or video session start;
- virtual rooming completion;
- remote reading ingestion;
- RPM/RTM threshold evaluation;
- remote alert creation;
- remote escalation routing;
- device enrollment or assignment;
- device platform calls;
- patient instruction sending;
- patient messaging;
- visit modality changes;
- care-program activation;
- event publication or replay;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- clinical, billing, coding, claim, order, or medical-necessity decisions.

The M27 UI may show synthetic labels for hybrid modality, telehealth precheck, virtual rooming, remote signal freshness, escalation safety, device onboarding, and patient instruction boundaries only. These labels are local in-memory display context and are not authoritative remote-care, monitoring, device, communication, clinical, or billing state.

## M09 Records Backend Boundary Addendum

Figma and frontend review must not decide source retrieval rules, HIE connectivity, ADT feed consumption, diagnostic interface ingestion, AI/RAG summarization, source provenance validation, missing-data task creation, audit payloads, RBAC/ABAC enforcement, database schema behavior, EHR/PM writeback, or clinical interpretation. The current M09 UI is synthetic, local, and non-executable.

## M10 Medication Sentinel Backend Boundary Addendum

Figma and frontend review must not decide medication reconciliation rules, clinical medication safety rules, dose checks, adherence-risk models, formulary evaluation, PDMP querying, pharmacy messaging, refill synchronization, order behavior, audit payloads, RBAC/ABAC enforcement, database schema behavior, EHR/PM writeback, AI/RAG behavior, or pharmacy/payer integrations. The current M10 UI is synthetic, local, and non-executable.

## M05 Panel Backend Boundary Addendum

Figma and frontend review must not decide panel risk scoring rules, care gap calculation, recall closure logic, outreach candidate creation, campaign launch rules, no-show segmentation, patient scheduling, patient communication, consent evaluation, payer integration, audit payloads, RBAC/ABAC enforcement, database schema behavior, workflow routing, EHR/PM writeback, AI model behavior, or population-health automation. The current M05 UI is synthetic, local, and non-executable.

## M06 Access Backend Boundary Addendum

Figma and frontend review must not decide visit-type classification rules, duration prediction, capacity optimization, schedule-risk scoring, slot reservation, appointment booking, template publishing, provider/MA continuity assignment, patient access decisions, patient communication, audit payloads, RBAC/ABAC enforcement, database schema behavior, scheduling-system integration, workflow routing, EHR/PM writeback, AI model behavior, or access automation. The current M06 UI is synthetic, local, and non-executable.
## M22 AURA Intelligence Product UI Addendum

Figma and frontend design must not decide or imply:
- metric calculation logic;
- analytics warehouse refresh behavior;
- executive insight generation or publication;
- predictive model execution;
- forecasting methodology;
- equity stratifier execution;
- quality, revenue, or outcomes scoring;
- dashboard export or snapshot persistence;
- improvement workflow launch;
- RBAC/ABAC enforcement;
- audit persistence;
- database reads/writes;
- API client transport;
- event emission/consumption;
- clinical, billing, coding, claim, order, medical-necessity, payer, patient-message, or AI behavior.

M22 may display synthetic labels, local review state, source traceability, disabled action labels, and role scaffolding only.
## M23 AURA Copilot Product UI Addendum

Figma and frontend design must not decide or imply:
- model gateway behavior;
- Azure OpenAI calls;
- RAG retrieval;
- source text display;
- prompt execution;
- tool execution;
- agent runs;
- generated AI output;
- confidence calculation;
- risk classification;
- source attribution execution;
- output approval or rejection execution;
- prompt version publication;
- model evaluation;
- hallucination, bias, or drift detection;
- AI audit persistence;
- workflow routing;
- EHR/PM writeback;
- patient messaging;
- clinical, billing, coding, claim, order, medical-necessity, infection-control, final financial, or legal behavior.

M23 may display synthetic labels, local review state, source traceability, disabled action labels, draft-only placeholders, and role scaffolding only.
## M24 AURA Govern Product UI Addendum

Figma and frontend design must not decide or imply:
- model governance execution;
- model registry mutation;
- model-card publication;
- bias/drift evaluation;
- model evaluation;
- evidence-pack generation or publication;
- AI incident logging;
- regulatory conclusions;
- legal or financial conclusions;
- compliance-system calls;
- AI audit persistence;
- workflow routing;
- EHR/PM writeback;
- patient messaging;
- clinical, billing, coding, claim, order, medical-necessity, infection-control, final financial, or legal behavior.

M24 may display synthetic labels, local review state, source traceability, disabled action labels, model-governance placeholders, and role scaffolding only.

## M00 AURA Admin Studio Product UI Addendum

Figma and frontend design must not decide or imply:
- tenant creation;
- site creation;
- service-line creation;
- care-pod creation;
- feature-flag mutation;
- configuration-profile publishing;
- policy approval;
- role-bundle mutation;
- autopilot feature enablement;
- environment readiness mutation;
- tenant isolation decisions;
- RBAC/ABAC enforcement;
- identity-provider calls;
- cloud-service calls;
- audit persistence;
- database reads/writes;
- API client transport;
- event emission/consumption;
- workflow routing;
- EHR/PM writeback;
- patient messaging;
- clinical, billing, coding, claim, order, medical-necessity, infection-control, final financial, legal, or AI behavior.

M00 may display synthetic labels, local review state, source traceability, disabled action labels, Admin Studio placeholders, and role scaffolding only.

## M01 AURA Trust Product UI Addendum

Figma and frontend design must not decide or imply:
- authentication;
- authorization;
- RBAC evaluation or enforcement;
- ABAC evaluation or enforcement;
- attribute policy evaluation;
- consent evaluation;
- caregiver-access grants;
- break-glass opening or closing;
- denied-action execution;
- audit event logging or persistence;
- Entra calls;
- identity-provider calls;
- SAML/OIDC behavior;
- tenant isolation decisions;
- database reads/writes;
- API client transport;
- event emission/consumption;
- workflow routing;
- EHR/PM writeback;
- patient messaging;
- clinical, billing, coding, claim, order, medical-necessity, infection-control, final financial, legal, or AI behavior.

M01 may display synthetic labels, local review state, source traceability, disabled action labels, Trust placeholders, and role scaffolding only.

## M25 AURA Integrate Product UI Addendum

Figma and frontend design must not decide or imply:
- FHIR API calls;
- HL7 message processing;
- X12 transaction processing;
- RTLS adapter calls;
- credential use;
- EHR/PM writeback;
- dead-letter replay;
- integration connection mutation;
- adapter execution;
- mapping profile publication;
- webhook subscription mutation;
- sync-job execution;
- payer calls;
- clearinghouse calls;
- external integration calls;
- live RTLS ingestion;
- payload parsing;
- audit event logging or persistence;
- authentication;
- authorization;
- RBAC/ABAC enforcement;
- database reads/writes;
- API client transport;
- event emission/consumption;
- workflow routing;
- patient messaging;
- clinical, billing, coding, claim, order, medical-necessity, infection-control, final financial, legal, or AI behavior.

M25 may display synthetic labels, local review state, source traceability, disabled action labels, integration placeholders, event-name trace labels, and role scaffolding only.

## M26 AURA Data Product UI Addendum

Figma and frontend design must not decide or imply:
- database reads or writes;
- warehouse loads or queries;
- vector-store queries;
- search index updates;
- graph mutation;
- graph edge creation;
- lineage mutation;
- retention execution;
- redaction or deletion behavior;
- data-quality job execution;
- canonical entity mutation;
- payload parsing or payload display;
- audit event logging or persistence;
- authentication;
- authorization;
- RBAC/ABAC enforcement;
- database job scheduling;
- storage account calls;
- API client transport;
- event emission/consumption;
- workflow routing;
- EHR/PM writeback;
- external integration calls;
- patient messaging;
- clinical, billing, coding, claim, order, medical-necessity, infection-control, final financial, legal, or AI behavior.

M26 may display synthetic labels, local review state, source traceability, disabled action labels, Data Cloud placeholders, event-name trace labels, and role scaffolding only.

## M28 AURA Rules Studio Product UI Addendum

Figma and frontend design must not decide or imply:
- rule authoring execution;
- rule simulation execution;
- rule approval;
- rule activation;
- rule rollback;
- policy enforcement;
- standing-order activation;
- payer-rule evaluation;
- medical-necessity decisions;
- clinical order creation;
- billing rule execution;
- payer calls;
- EHR/PM calls;
- model gateway calls;
- rule payload display;
- simulation result generation;
- decision-trace generation;
- audit event logging or persistence;
- authentication;
- authorization;
- RBAC/ABAC enforcement;
- database reads/writes;
- API client transport;
- event emission/consumption;
- workflow routing;
- EHR/PM writeback;
- external integration calls;
- patient messaging;
- clinical, billing, coding, claim, order, medical-necessity, infection-control, final financial, legal, or AI behavior.

M28 may display synthetic labels, local review state, source traceability, disabled action labels, Rules Studio placeholders, event-name trace labels, and role scaffolding only.

## M29 AURA Excellence Product UI Addendum

Figma and frontend design must not decide or imply:
- defect creation;
- defect mutation;
- root-cause assignment;
- improvement action creation;
- training assignment;
- playbook publishing;
- excellence workflow routing;
- review meeting scheduling;
- reliability metric persistence;
- HR or punitive action;
- no-blame policy execution;
- audit event logging or persistence;
- authentication;
- authorization;
- RBAC/ABAC enforcement;
- database reads/writes;
- API client transport;
- event emission/consumption;
- workflow routing;
- EHR/PM writeback;
- external integration calls;
- patient messaging;
- clinical, billing, coding, claim, order, medical-necessity, infection-control, final financial, legal, or AI behavior.

M29 may display synthetic labels, local review state, source traceability, disabled action labels, Excellence placeholders, event-name trace labels, and role scaffolding only.

## M30 AURA Primary Care Service Playbook Product UI Addendum

Figma and frontend design must not decide or imply:
- playbook execution;
- service readiness marking;
- service-state transition;
- checklist completion;
- billing-readiness calculation;
- service opportunity creation;
- service rules execution;
- payer-rule evaluation;
- payer calls;
- clinical readiness finalization;
- billing, coding, charge, claim, order, or medical-necessity decisions;
- infection-control guardrail execution;
- care-program activation;
- playbook version publishing;
- audit event logging or persistence;
- authentication;
- authorization;
- RBAC/ABAC enforcement;
- database reads/writes;
- API client transport;
- event emission/consumption;
- workflow routing;
- EHR/PM writeback;
- external integration calls;
- patient messaging;
- final financial, legal, or AI behavior.

M30 may display synthetic labels, local review state, source traceability, disabled action labels, Service Playbook placeholders, event-name trace labels, and role scaffolding only.

## M31 AURA Specialty Pack Product UI Addendum

Figma and frontend design must not decide or imply:
- specialty pack installation;
- specialty pack enablement;
- specialty workflow creation;
- specialty workflow execution;
- specialty fixture execution;
- rule-bundle activation;
- specialty pack deployment;
- UI pack publishing;
- specialty configuration mutation;
- metric persistence;
- RCM mapping execution;
- payer calls;
- billing, coding, charge, claim, order, or medical-necessity decisions;
- clinical readiness finalization;
- infection-control guardrail execution;
- audit event logging or persistence;
- authentication;
- authorization;
- RBAC/ABAC enforcement;
- database reads/writes;
- API client transport;
- event emission/consumption;
- workflow routing;
- EHR/PM writeback;
- external integration calls;
- patient messaging;
- final financial, legal, or AI behavior.

M31 may display synthetic labels, local review state, source traceability, disabled action labels, Specialty Pack placeholders, event-name trace labels, and role scaffolding only.

## M32 AURA Supervision Product UI Addendum

Figma and frontend design must not decide or imply:
- supervision assignment;
- supervision relationship mutation;
- chart-review routing;
- chart-review completion;
- medical director signoff;
- supervision decisioning;
- intervention approval;
- credentialing mutation;
- payer enrollment mutation;
- payer calls;
- scope-policy enforcement;
- collaboration-agreement publication;
- legal conclusions;
- audit event logging or persistence;
- authentication;
- authorization;
- RBAC/ABAC enforcement;
- database reads/writes;
- API client transport;
- event emission/consumption;
- workflow routing;
- EHR/PM writeback;
- external integration calls;
- patient messaging;
- clinical, billing, coding, claim, order, medical-necessity, infection-control, final financial, legal, or AI behavior.

M32 may display synthetic labels, local review state, source traceability, disabled action labels, Supervision placeholders, event-name trace labels, and role scaffolding only.

## M34 AURA Developer Platform Product UI Addendum

Figma and frontend design must not decide or imply:
- API-key creation;
- secret display, storage, validation, rotation, or retrieval;
- credential, token, private key, or connection-string handling;
- developer sandbox creation;
- fixture patient generation;
- sandbox data seeding;
- SDK generation;
- SDK builds;
- package-registry calls;
- schema registration;
- contract publication;
- generated-code publication;
- event replay;
- event migration;
- event replay job creation;
- Codex task execution;
- Codex run persistence;
- CI/CD execution;
- cloud service calls;
- audit event logging or persistence;
- authentication;
- authorization;
- RBAC/ABAC enforcement;
- database reads/writes;
- API client transport;
- event emission/consumption;
- workflow routing;
- EHR/PM writeback;
- external integration calls;
- patient messaging;
- clinical, billing, coding, claim, order, medical-necessity, infection-control, final financial, legal, or AI behavior.

M34 may display synthetic labels, local review state, source traceability, disabled action labels, Developer Platform placeholders, redaction labels, event-name trace labels, and role scaffolding only.
