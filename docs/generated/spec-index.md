# AURA ClinicOS Generated Spec Index

Generated: 2026-05-15T21:58:07.429Z

## Artifact inventory

- modules: docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json
- events: docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json
- agents: docs/specs/v6_1/AURA_ClinicOS_AI_Agent_Registry_v6_1.json
- backlog: docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json
- screens: docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json
- components: docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Component_Registry_v6_1.json
- routes: docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json
- rbac: docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv
- openapi: docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml
- sql: docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql
- tests: docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json

## Modules

| Module | Name | Domain |
|---|---|---|
| M00 | AURA Admin Studio: Platform Shell, Tenant Administration, and Configuration Studio | platform configuration, tenant policy, site setup, feature flags, role bundling, and operational governance |
| M01 | AURA Trust: Identity, Access, RBAC/ABAC, Consent, and Privacy Enforcement | Entra identity, staff access, patient consent, caregiver access, privacy controls, break-glass, and audit evidence |
| M02 | AURA Flow RTLS: Clinic Digital Twin and RTLS Fusion Engine | hybrid BLE/UWB real-time location, rooms, staff, patients, equipment, queue state, and live clinic model |
| M03 | AURA Readiness Graph: Visit Readiness Graph and Shared Encounter State | canonical patient-visit graph connecting clinical, RCM, quality, infection, flow, and care-management readiness |
| M04 | AURA Work: Event Fabric, Workflow Engine, Task Orchestration, and Work Queues | event-driven workflows, queues, SLAs, escalations, Temporal workflows, and staff task orchestration |
| M05 | AURA Panel: Panel Intelligence and Proactive Outreach Engine | population health, recall, risk stratification, outreach campaigns, quality and value-based care opportunity creation |
| M06 | AURA Access: Scheduling, Access, Visit-Type Optimization, and Capacity Design | access, schedule templates, visit classification, 30-minute default visits, pod capacity, and service-line capacity design |
| M07 | AURA PreVisit: Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine | full staff work before NP encounter from panel intelligence to one-page NP handoff |
| M08 | AURA FrontDesk: Registration, Patient Identity, Consent, and Front Desk Readiness | check-in, identity, demographics, guarantor, consent, interpreter, forms, patient financial first impression |
| M09 | AURA Records: Records, HIE, ADT, Diagnostics, and External Data Retrieval | outside records, ADT, HIE, labs, imaging, specialists, immunization registry, and source-linked summarization |
| M10 | AURA Medication Sentinel: Medication and Pharmacy Intelligence | medication reconciliation, fill history, formulary, adherence, interactions, PDMP workflow, affordability, and pharmacy tasks |
| M11 | AURA RevCycle: Eligibility, Estimates, Payments, Notices, and Financial Experience | time-of-service revenue cycle, patient responsibility, Good Faith Estimates, copays, payment plans, financial assistance, and ethical collections |
| M12 | AURA Auth: Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention | payer rules, referral/auth workflows, medical necessity checks, LCD/NCD/payer policy logic, appeals, and denial prevention |
| M13 | AURA QualityGuard: Measure Logic, Care Gaps, Outcomes, and Structured Reporting | HEDIS/STARS, MIPS/MVP, internal outcomes, measure denominators, gaps, exclusions, and structured data capture |
| M14 | AURA InfectionShield: Outpatient Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools | infection-risk screening, room/equipment cleaning, PPE prompts, direct-rooming, exposure reconstruction, and hand hygiene architecture |
| M15 | AURA CareOps: Care Management Opportunity Engine for TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN | care management eligibility, consent, care plan, monthly activity tracking, duplicate-billing controls, and value-based care support |
| M16 | AURA Rooming: Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff | MA rooming, vitals, screenings, standing orders, telehealth rooming, immediate escalation, and handoff production |
| M17 | AURA NP Cockpit: NP Decision Cockpit and Encounter Support | NP-facing decision view, source-linked handoff, supervision/chart review support, documentation prompts, and encounter support |
| M18 | AURA Patient Concierge: Patient Engagement Platform | SMS/web-first patient engagement, forms, reminders, estimates, wayfinding, wait updates, education, and two-way support |
| M19 | AURA Command Center: Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer | live operations, dynamic rooming, staffing, queue optimization, delay prediction, and governed autopilot future state |
| M20 | AURA AssetOps: Rooms, Environmental Services, Equipment, Supplies, and Asset Command | rooms, equipment, supplies, inventory, environmental services, device readiness, and asset-linked workflows |
| M21 | AURA Charge Integrity: Claim Readiness, Coding Support, Charge Capture, and Denial Learning | charge candidates, coding/documentation support, claim readiness, denial prevention, pre-bill holds, and learning loops |
| M22 | AURA Intelligence: Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence | executive reporting, operational analytics, outcomes, revenue, quality, equity, staff workload, and institutional excellence metrics |
| M23 | AURA Copilot: AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation | agent runtime, LLM/RAG, tool orchestration, prompt registry, approval workflows, output verification, and AI observability |
| M24 | AURA Govern: AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence | NIST AI RMF-style controls, ONC HTI-1 transparency, FDA CDS boundary, model risk, audit evidence, and compliance packs |
| M25 | AURA Integrate: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries | interoperability gateway, vendor-neutral adapters, Epic and athena/eClinicalWorks tracks, API normalization, and integration operations |
| M26 | AURA Data: Data Platform, Knowledge Graph, Warehouse, Search, and Retention | Azure-first data platform, operational database, event store, knowledge graph, warehouse, search, vector, retention, and lineage |
| M27 | AURA VirtualCare: Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface | telehealth, virtual rooming, RPM/RTM, device data, hybrid visits, escalation, and remote patient workflows |
| M28 | AURA Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration | deterministic rules, configuration authoring, rule versioning, simulation, validation, and deployment |
| M29 | AURA Excellence: Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop | defect logging, no-blame review, training, process improvement, knowledge base, and world-class institution playbooks |
| M30 | AURA Primary Care Service Playbook Engine | Primary Care Service Playbook Engine |
| M31 | AURA Specialty Pack Framework and Enterprise Multispecialty Expansion | Specialty Pack Framework and Enterprise Multispecialty Expansion |
| M32 | AURA Supervision, Medical Director, Credentialing, and Chart Review Operations | Supervision, Medical Director, Credentialing, and Chart Review Operations |
| M33 | AURA Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio | Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio |
| M34 | AURA Developer Platform, SDK, Internal Tools, and Codex Build Harness | Developer Platform, SDK, Internal Tools, and Codex Build Harness |
| M35 | AURA Security Operations, Incident Response, Business Continuity, and Downtime Mode | Security Operations, Incident Response, Business Continuity, and Downtime Mode |

## Screens

| Screen ID | Name | Module | Route |
|---|---|---|---|
|  |  | M00 | /app/m00/tenant-setup-wizard |
|  |  | M00 | /app/m00/feature-flag-matrix |
|  |  | M00 | /app/m00/rule-pack-publish-flow |
|  |  | M00 | /app/m00/configuration-diff-viewer |
|  |  | M00 | /app/m00/environment-readiness-board |
|  |  | M01 | /app/m01/role-builder |
|  |  | M01 | /app/m01/entra-group-mapping |
|  |  | M01 | /app/m01/access-review-queue |
|  |  | M01 | /app/m01/break-glass-console |
|  |  | M01 | /app/m01/consent-roi-viewer |
|  |  | M02 | /app/m02/live-clinic-map |
|  |  | M02 | /app/m02/rtls-anchor-health-board |
|  |  | M02 | /app/m02/location-confidence-timeline |
|  |  | M02 | /app/m02/asset-proximity-view |
|  |  | M02 | /app/m02/rtls-simulation-console |
|  |  | M03 | /app/m03/visit-readiness-graph-canvas |
|  |  | M03 | /app/m03/score-dissection-drawer |
|  |  | M03 | /app/m03/patient-state-timeline |
|  |  | M03 | /app/m03/stop-warning-logic-panel |
|  |  | M03 | /app/m03/cross-module-dependency-view |
|  |  | M04 | /app/m04/work-queue-board |
|  |  | M04 | /app/m04/task-sla-heatmap |
|  |  | M04 | /app/m04/workflow-run-inspector |
|  |  | M04 | /app/m04/escalation-chain-viewer |
|  |  | M04 | /app/m04/temporal-execution-trace |
|  |  | M05 | /app/m05/panel-risk-registry |
|  |  | M05 | /app/m05/outreach-campaign-builder |
|  |  | M05 | /app/m05/recall-gap-board |
|  |  | M05 | /app/m05/no-show-risk-segmenter |
|  |  | M05 | /app/m05/value-based-opportunity-explorer |
|  |  | M06 | /app/m06/smart-schedule-board |
|  |  | M06 | /app/m06/capacity-simulator |
|  |  | M06 | /app/m06/visit-type-classifier |
|  |  | M06 | /app/m06/slot-template-studio |
|  |  | M06 | /app/m06/provider-ma-continuity-map |
|  |  | M07 | /app/m07/pre-visit-command-center |
|  |  | M07 | /app/m07/day-before-scrub-board |
|  |  | M07 | /app/m07/huddle-board |
|  |  | M07 | /app/m07/readiness-lock-console |
|  |  | M07 | /app/m07/np-handoff-builder |
|  |  | M08 | /app/m08/front-desk-cockpit |
|  |  | M08 | /app/m08/identity-verification-panel |
|  |  | M08 | /app/m08/eligibility-exception-drawer |
|  |  | M08 | /app/m08/financial-script-assistant |
|  |  | M08 | /app/m08/check-in-queue |
|  |  | M09 | /app/m09/records-retrieval-workbench |
|  |  | M09 | /app/m09/adt-event-feed |
|  |  | M09 | /app/m09/outside-document-summarizer |
|  |  | M09 | /app/m09/missing-data-queue |
|  |  | M09 | /app/m09/source-provenance-viewer |
|  |  | M10 | /app/m10/medication-review-workbench |
|  |  | M10 | /app/m10/fill-history-timeline |
|  |  | M10 | /app/m10/formulary-barrier-queue |
|  |  | M10 | /app/m10/pdmp-workflow-tracker |
|  |  | M10 | /app/m10/refill-synchronization-panel |
|  |  | M11 | /app/m11/revenue-readiness-board |
|  |  | M11 | /app/m11/estimate-gfe-workbench |
|  |  | M11 | /app/m11/patient-responsibility-panel |
|  |  | M11 | /app/m11/payment-plan-assistant |
|  |  | M11 | /app/m11/financial-assistance-router |
|  |  | M12 | /app/m12/payer-rules-library |
|  |  | M12 | /app/m12/authorization-workbench |
|  |  | M12 | /app/m12/referral-tracker |
|  |  | M12 | /app/m12/medical-necessity-checker |
|  |  | M12 | /app/m12/denial-prevention-queue |
|  |  | M13 | /app/m13/qualityguard-registry |
|  |  | M13 | /app/m13/care-gap-workbench |
|  |  | M13 | /app/m13/measure-definition-studio |
|  |  | M13 | /app/m13/structured-exclusion-panel |
|  |  | M13 | /app/m13/outcome-trend-explorer |
|  |  | M14 | /app/m14/infectionshield-room-board |
|  |  | M14 | /app/m14/ppe-readiness-panel |
|  |  | M14 | /app/m14/cleaning-task-board |
|  |  | M14 | /app/m14/exposure-reconstruction-graph |
|  |  | M14 | /app/m14/equipment-contamination-queue |
|  |  | M15 | /app/m15/careops-eligibility-registry |
|  |  | M15 | /app/m15/tcm-command-flow |
|  |  | M15 | /app/m15/ccm-apcm-enrollment-panel |
|  |  | M15 | /app/m15/rpm-device-board |
|  |  | M15 | /app/m15/care-plan-builder |
|  |  | M16 | /app/m16/ma-rooming-cockpit |
|  |  | M16 | /app/m16/telehealth-pre-rooming-panel |
|  |  | M16 | /app/m16/vitals-protocol-assistant |
|  |  | M16 | /app/m16/standing-order-panel |
|  |  | M16 | /app/m16/final-handoff-screen |
|  |  | M17 | /app/m17/np-decision-cockpit |
|  |  | M17 | /app/m17/clinical-agenda-panel |
|  |  | M17 | /app/m17/decision-required-list |
|  |  | M17 | /app/m17/source-linked-handoff-viewer |
|  |  | M17 | /app/m17/supervision-review-queue |
|  |  | M18 | /app/m18/patient-concierge-inbox |
|  |  | M18 | /app/m18/sms-web-campaign-builder |
|  |  | M18 | /app/m18/digital-forms-portal |
|  |  | M18 | /app/m18/wayfinding-wait-time-board |
|  |  | M18 | /app/m18/patient-financial-message-console |
|  |  | M19 | /app/m19/flow-command-center |
|  |  | M19 | /app/m19/dynamic-sequence-optimizer |
|  |  | M19 | /app/m19/staff-load-map |
|  |  | M19 | /app/m19/bottleneck-root-cause-card |
|  |  | M19 | /app/m19/autopilot-recommendation-queue |
|  |  | M20 | /app/m20/asset-command-board |
|  |  | M20 | /app/m20/supply-par-level-panel |
|  |  | M20 | /app/m20/evs-turnover-queue |
|  |  | M20 | /app/m20/equipment-cleaning-status |
|  |  | M20 | /app/m20/inventory-event-timeline |
|  |  | M21 | /app/m21/claimguard-prebill-board |
|  |  | M21 | /app/m21/charge-candidate-queue |
|  |  | M21 | /app/m21/documentation-gap-panel |
|  |  | M21 | /app/m21/risk-adjustment-evidence-viewer |
|  |  | M21 | /app/m21/denial-learning-console |
|  |  | M22 | /app/m22/executive-intelligence-dashboard |
|  |  | M22 | /app/m22/quality-revenue-outcomes-cockpit |
|  |  | M22 | /app/m22/equity-stratification-explorer |
|  |  | M22 | /app/m22/forecasting-studio |
|  |  | M22 | /app/m22/metric-drilldown-workbench |
|  |  | M23 | /app/m23/copilot-panel |
|  |  | M23 | /app/m23/agent-run-inspector |
|  |  | M23 | /app/m23/prompt-registry |
|  |  | M23 | /app/m23/tool-approval-queue |
|  |  | M23 | /app/m23/rag-source-viewer |
|  |  | M24 | /app/m24/ai-governance-console |
|  |  | M24 | /app/m24/model-registry |
|  |  | M24 | /app/m24/bias-drift-monitor |
|  |  | M24 | /app/m24/human-override-audit |
|  |  | M24 | /app/m24/regulatory-boundary-board |
|  |  | M25 | /app/m25/integration-hub |
|  |  | M25 | /app/m25/fhir-mapping-viewer |
|  |  | M25 | /app/m25/hl7-v2-feed-monitor |
|  |  | M25 | /app/m25/x12-transaction-dashboard |
|  |  | M25 | /app/m25/rtls-adapter-console |
|  |  | M26 | /app/m26/data-cloud-console |
|  |  | M26 | /app/m26/knowledge-graph-explorer |
|  |  | M26 | /app/m26/search-vector-admin |
|  |  | M26 | /app/m26/retention-policy-board |
|  |  | M26 | /app/m26/data-quality-monitor |
|  |  | M27 | /app/m27/hybrid-care-board |
|  |  | M27 | /app/m27/telehealth-queue |
|  |  | M27 | /app/m27/rpm-rtm-signal-monitor |
|  |  | M27 | /app/m27/remote-escalation-panel |
|  |  | M27 | /app/m27/device-onboarding-workflow |
|  |  | M28 | /app/m28/rules-studio |
|  |  | M28 | /app/m28/standing-order-builder |
|  |  | M28 | /app/m28/payer-rule-editor |
|  |  | M28 | /app/m28/stop-logic-matrix |
|  |  | M28 | /app/m28/simulation-test-harness |
|  |  | M29 | /app/m29/excellence-loop-board |
|  |  | M29 | /app/m29/defect-log |
|  |  | M29 | /app/m29/training-assignment-tracker |
|  |  | M29 | /app/m29/root-cause-analysis-canvas |
|  |  | M29 | /app/m29/improvement-experiment-tracker |
|  |  | M30 | /app/m30/primary-care-service-playbook-home |
|  |  | M30 | /app/m30/awv-ippe-playbook-builder |
|  |  | M30 | /app/m30/tcm-playbook-command-view |
|  |  | M30 | /app/m30/chronic-disease-follow-up-playbook |
|  |  | M30 | /app/m30/procedure-vaccine-lab-service-guardrail-board |
|  |  | M31 | /app/m31/specialty-pack-catalog |
|  |  | M31 | /app/m31/specialty-workflow-composer |
|  |  | M31 | /app/m31/specialty-ui-pack-previewer |
|  |  | M31 | /app/m31/specialty-metric-and-rcm-mapper |
|  |  | M31 | /app/m31/specialty-deployment-simulator |
|  |  | M32 | /app/m32/supervision-assignment-board |
|  |  | M32 | /app/m32/chart-review-queue |
|  |  | M32 | /app/m32/medical-director-oversight-console |
|  |  | M32 | /app/m32/credentialing-and-payer-enrollment-tracker |
|  |  | M32 | /app/m32/scope-policy-matrix |
|  |  | M33 | /app/m33/value-based-contract-cockpit |
|  |  | M33 | /app/m33/stars-and-hedis-performance-studio |
|  |  | M33 | /app/m33/risk-adjustment-review-board |
|  |  | M33 | /app/m33/payer-attribution-explorer |
|  |  | M33 | /app/m33/incentive-opportunity-modeler |
|  |  | M34 | /app/m34/developer-portal-home |
|  |  | M34 | /app/m34/sdk-explorer |
|  |  | M34 | /app/m34/api-key-and-environment-console |
|  |  | M34 | /app/m34/sandbox-data-seeder |
|  |  | M34 | /app/m34/codex-build-harness-dashboard |
|  |  | M35 | /app/m35/security-operations-center |
|  |  | M35 | /app/m35/incident-response-console |
|  |  | M35 | /app/m35/downtime-command-board |
|  |  | M35 | /app/m35/business-continuity-runbook-viewer |
|  |  | M35 | /app/m35/recovery-drill-simulator |

## Routes

| Path | Screen ID | Module |
|---|---|---|
| /app/m00/tenant-setup-wizard | M00-S01 |  |
| /app/m00/feature-flag-matrix | M00-S02 |  |
| /app/m00/rule-pack-publish-flow | M00-S03 |  |
| /app/m00/configuration-diff-viewer | M00-S04 |  |
| /app/m00/environment-readiness-board | M00-S05 |  |
| /app/m01/role-builder | M01-S01 |  |
| /app/m01/entra-group-mapping | M01-S02 |  |
| /app/m01/access-review-queue | M01-S03 |  |
| /app/m01/break-glass-console | M01-S04 |  |
| /app/m01/consent-roi-viewer | M01-S05 |  |
| /app/m02/live-clinic-map | M02-S01 |  |
| /app/m02/rtls-anchor-health-board | M02-S02 |  |
| /app/m02/location-confidence-timeline | M02-S03 |  |
| /app/m02/asset-proximity-view | M02-S04 |  |
| /app/m02/rtls-simulation-console | M02-S05 |  |
| /app/m03/visit-readiness-graph-canvas | M03-S01 |  |
| /app/m03/score-dissection-drawer | M03-S02 |  |
| /app/m03/patient-state-timeline | M03-S03 |  |
| /app/m03/stop-warning-logic-panel | M03-S04 |  |
| /app/m03/cross-module-dependency-view | M03-S05 |  |
| /app/m04/work-queue-board | M04-S01 |  |
| /app/m04/task-sla-heatmap | M04-S02 |  |
| /app/m04/workflow-run-inspector | M04-S03 |  |
| /app/m04/escalation-chain-viewer | M04-S04 |  |
| /app/m04/temporal-execution-trace | M04-S05 |  |
| /app/m05/panel-risk-registry | M05-S01 |  |
| /app/m05/outreach-campaign-builder | M05-S02 |  |
| /app/m05/recall-gap-board | M05-S03 |  |
| /app/m05/no-show-risk-segmenter | M05-S04 |  |
| /app/m05/value-based-opportunity-explorer | M05-S05 |  |
| /app/m06/smart-schedule-board | M06-S01 |  |
| /app/m06/capacity-simulator | M06-S02 |  |
| /app/m06/visit-type-classifier | M06-S03 |  |
| /app/m06/slot-template-studio | M06-S04 |  |
| /app/m06/provider-ma-continuity-map | M06-S05 |  |
| /app/m07/pre-visit-command-center | M07-S01 |  |
| /app/m07/day-before-scrub-board | M07-S02 |  |
| /app/m07/huddle-board | M07-S03 |  |
| /app/m07/readiness-lock-console | M07-S04 |  |
| /app/m07/np-handoff-builder | M07-S05 |  |
| /app/m08/front-desk-cockpit | M08-S01 |  |
| /app/m08/identity-verification-panel | M08-S02 |  |
| /app/m08/eligibility-exception-drawer | M08-S03 |  |
| /app/m08/financial-script-assistant | M08-S04 |  |
| /app/m08/check-in-queue | M08-S05 |  |
| /app/m09/records-retrieval-workbench | M09-S01 |  |
| /app/m09/adt-event-feed | M09-S02 |  |
| /app/m09/outside-document-summarizer | M09-S03 |  |
| /app/m09/missing-data-queue | M09-S04 |  |
| /app/m09/source-provenance-viewer | M09-S05 |  |
| /app/m10/medication-review-workbench | M10-S01 |  |
| /app/m10/fill-history-timeline | M10-S02 |  |
| /app/m10/formulary-barrier-queue | M10-S03 |  |
| /app/m10/pdmp-workflow-tracker | M10-S04 |  |
| /app/m10/refill-synchronization-panel | M10-S05 |  |
| /app/m11/revenue-readiness-board | M11-S01 |  |
| /app/m11/estimate-gfe-workbench | M11-S02 |  |
| /app/m11/patient-responsibility-panel | M11-S03 |  |
| /app/m11/payment-plan-assistant | M11-S04 |  |
| /app/m11/financial-assistance-router | M11-S05 |  |
| /app/m12/payer-rules-library | M12-S01 |  |
| /app/m12/authorization-workbench | M12-S02 |  |
| /app/m12/referral-tracker | M12-S03 |  |
| /app/m12/medical-necessity-checker | M12-S04 |  |
| /app/m12/denial-prevention-queue | M12-S05 |  |
| /app/m13/qualityguard-registry | M13-S01 |  |
| /app/m13/care-gap-workbench | M13-S02 |  |
| /app/m13/measure-definition-studio | M13-S03 |  |
| /app/m13/structured-exclusion-panel | M13-S04 |  |
| /app/m13/outcome-trend-explorer | M13-S05 |  |
| /app/m14/infectionshield-room-board | M14-S01 |  |
| /app/m14/ppe-readiness-panel | M14-S02 |  |
| /app/m14/cleaning-task-board | M14-S03 |  |
| /app/m14/exposure-reconstruction-graph | M14-S04 |  |
| /app/m14/equipment-contamination-queue | M14-S05 |  |
| /app/m15/careops-eligibility-registry | M15-S01 |  |
| /app/m15/tcm-command-flow | M15-S02 |  |
| /app/m15/ccm-apcm-enrollment-panel | M15-S03 |  |
| /app/m15/rpm-device-board | M15-S04 |  |
| /app/m15/care-plan-builder | M15-S05 |  |
| /app/m16/ma-rooming-cockpit | M16-S01 |  |
| /app/m16/telehealth-pre-rooming-panel | M16-S02 |  |
| /app/m16/vitals-protocol-assistant | M16-S03 |  |
| /app/m16/standing-order-panel | M16-S04 |  |
| /app/m16/final-handoff-screen | M16-S05 |  |
| /app/m17/np-decision-cockpit | M17-S01 |  |
| /app/m17/clinical-agenda-panel | M17-S02 |  |
| /app/m17/decision-required-list | M17-S03 |  |
| /app/m17/source-linked-handoff-viewer | M17-S04 |  |
| /app/m17/supervision-review-queue | M17-S05 |  |
| /app/m18/patient-concierge-inbox | M18-S01 |  |
| /app/m18/sms-web-campaign-builder | M18-S02 |  |
| /app/m18/digital-forms-portal | M18-S03 |  |
| /app/m18/wayfinding-wait-time-board | M18-S04 |  |
| /app/m18/patient-financial-message-console | M18-S05 |  |
| /app/m19/flow-command-center | M19-S01 |  |
| /app/m19/dynamic-sequence-optimizer | M19-S02 |  |
| /app/m19/staff-load-map | M19-S03 |  |
| /app/m19/bottleneck-root-cause-card | M19-S04 |  |
| /app/m19/autopilot-recommendation-queue | M19-S05 |  |
| /app/m20/asset-command-board | M20-S01 |  |
| /app/m20/supply-par-level-panel | M20-S02 |  |
| /app/m20/evs-turnover-queue | M20-S03 |  |
| /app/m20/equipment-cleaning-status | M20-S04 |  |
| /app/m20/inventory-event-timeline | M20-S05 |  |
| /app/m21/claimguard-prebill-board | M21-S01 |  |
| /app/m21/charge-candidate-queue | M21-S02 |  |
| /app/m21/documentation-gap-panel | M21-S03 |  |
| /app/m21/risk-adjustment-evidence-viewer | M21-S04 |  |
| /app/m21/denial-learning-console | M21-S05 |  |
| /app/m22/executive-intelligence-dashboard | M22-S01 |  |
| /app/m22/quality-revenue-outcomes-cockpit | M22-S02 |  |
| /app/m22/equity-stratification-explorer | M22-S03 |  |
| /app/m22/forecasting-studio | M22-S04 |  |
| /app/m22/metric-drilldown-workbench | M22-S05 |  |
| /app/m23/copilot-panel | M23-S01 |  |
| /app/m23/agent-run-inspector | M23-S02 |  |
| /app/m23/prompt-registry | M23-S03 |  |
| /app/m23/tool-approval-queue | M23-S04 |  |
| /app/m23/rag-source-viewer | M23-S05 |  |
| /app/m24/ai-governance-console | M24-S01 |  |
| /app/m24/model-registry | M24-S02 |  |
| /app/m24/bias-drift-monitor | M24-S03 |  |
| /app/m24/human-override-audit | M24-S04 |  |
| /app/m24/regulatory-boundary-board | M24-S05 |  |
| /app/m25/integration-hub | M25-S01 |  |
| /app/m25/fhir-mapping-viewer | M25-S02 |  |
| /app/m25/hl7-v2-feed-monitor | M25-S03 |  |
| /app/m25/x12-transaction-dashboard | M25-S04 |  |
| /app/m25/rtls-adapter-console | M25-S05 |  |
| /app/m26/data-cloud-console | M26-S01 |  |
| /app/m26/knowledge-graph-explorer | M26-S02 |  |
| /app/m26/search-vector-admin | M26-S03 |  |
| /app/m26/retention-policy-board | M26-S04 |  |
| /app/m26/data-quality-monitor | M26-S05 |  |
| /app/m27/hybrid-care-board | M27-S01 |  |
| /app/m27/telehealth-queue | M27-S02 |  |
| /app/m27/rpm-rtm-signal-monitor | M27-S03 |  |
| /app/m27/remote-escalation-panel | M27-S04 |  |
| /app/m27/device-onboarding-workflow | M27-S05 |  |
| /app/m28/rules-studio | M28-S01 |  |
| /app/m28/standing-order-builder | M28-S02 |  |
| /app/m28/payer-rule-editor | M28-S03 |  |
| /app/m28/stop-logic-matrix | M28-S04 |  |
| /app/m28/simulation-test-harness | M28-S05 |  |
| /app/m29/excellence-loop-board | M29-S01 |  |
| /app/m29/defect-log | M29-S02 |  |
| /app/m29/training-assignment-tracker | M29-S03 |  |
| /app/m29/root-cause-analysis-canvas | M29-S04 |  |
| /app/m29/improvement-experiment-tracker | M29-S05 |  |
| /app/m30/primary-care-service-playbook-home | M30-S01 |  |
| /app/m30/awv-ippe-playbook-builder | M30-S02 |  |
| /app/m30/tcm-playbook-command-view | M30-S03 |  |
| /app/m30/chronic-disease-follow-up-playbook | M30-S04 |  |
| /app/m30/procedure-vaccine-lab-service-guardrail-board | M30-S05 |  |
| /app/m31/specialty-pack-catalog | M31-S01 |  |
| /app/m31/specialty-workflow-composer | M31-S02 |  |
| /app/m31/specialty-ui-pack-previewer | M31-S03 |  |
| /app/m31/specialty-metric-and-rcm-mapper | M31-S04 |  |
| /app/m31/specialty-deployment-simulator | M31-S05 |  |
| /app/m32/supervision-assignment-board | M32-S01 |  |
| /app/m32/chart-review-queue | M32-S02 |  |
| /app/m32/medical-director-oversight-console | M32-S03 |  |
| /app/m32/credentialing-and-payer-enrollment-tracker | M32-S04 |  |
| /app/m32/scope-policy-matrix | M32-S05 |  |
| /app/m33/value-based-contract-cockpit | M33-S01 |  |
| /app/m33/stars-and-hedis-performance-studio | M33-S02 |  |
| /app/m33/risk-adjustment-review-board | M33-S03 |  |
| /app/m33/payer-attribution-explorer | M33-S04 |  |
| /app/m33/incentive-opportunity-modeler | M33-S05 |  |
| /app/m34/developer-portal-home | M34-S01 |  |
| /app/m34/sdk-explorer | M34-S02 |  |
| /app/m34/api-key-and-environment-console | M34-S03 |  |
| /app/m34/sandbox-data-seeder | M34-S04 |  |
| /app/m34/codex-build-harness-dashboard | M34-S05 |  |
| /app/m35/security-operations-center | M35-S01 |  |
| /app/m35/incident-response-console | M35-S02 |  |
| /app/m35/downtime-command-board | M35-S03 |  |
| /app/m35/business-continuity-runbook-viewer | M35-S04 |  |
| /app/m35/recovery-drill-simulator | M35-S05 |  |

## OpenAPI operation IDs

- getApiV61M00Health
- getApiV61M00Dashboard
- postApiV61M00Search
- postApiV61M00ActionsValidate
- postApiV61M00ActionsApprove
- getApiV61M00Audit
- getApiV61M00TenantId
- postApiV61M00Tenant
- getApiV61M00OrganizationId
- postApiV61M00Organization
- getApiV61M00SiteId
- postApiV61M00Site
- getApiV61M00CarepodId
- postApiV61M00Carepod
- getApiV61M00ServicelineId
- postApiV61M00Serviceline
- getApiV61M00ModulesubscriptionId
- postApiV61M00Modulesubscription
- getApiV61M01Health
- getApiV61M01Dashboard
- postApiV61M01Search
- postApiV61M01ActionsValidate
- postApiV61M01ActionsApprove
- getApiV61M01Audit
- getApiV61M01UserId
- postApiV61M01User
- getApiV61M01RoleId
- postApiV61M01Role
- getApiV61M01PermissionId
- postApiV61M01Permission
- getApiV61M01PolicyId
- postApiV61M01Policy
- getApiV61M01AccessdecisionId
- postApiV61M01Accessdecision
- getApiV61M01ConsentrecordId
- postApiV61M01Consentrecord
- getApiV61M02Health
- getApiV61M02Dashboard
- postApiV61M02Search
- postApiV61M02ActionsValidate
- postApiV61M02ActionsApprove
- getApiV61M02Audit
- getApiV61M02RtlsdeviceId
- postApiV61M02Rtlsdevice
- getApiV61M02BeaconId
- postApiV61M02Beacon
- getApiV61M02AnchorId
- postApiV61M02Anchor
- getApiV61M02LocationpingId
- postApiV61M02Locationping
- getApiV61M02PersonlocationId
- postApiV61M02Personlocation
- getApiV61M02AssetlocationId
- postApiV61M02Assetlocation
- getApiV61M03Health
- getApiV61M03Dashboard
- postApiV61M03Search
- postApiV61M03ActionsValidate
- postApiV61M03ActionsApprove
- getApiV61M03Audit
- getApiV61M03VisitgraphId
- postApiV61M03Visitgraph
- getApiV61M03VisitnodeId
- postApiV61M03Visitnode
- getApiV61M03ReadinessdomainId
- postApiV61M03Readinessdomain
- getApiV61M03ReadinessscoreId
- postApiV61M03Readinessscore
- getApiV61M03ReadinessfactorId
- postApiV61M03Readinessfactor
- getApiV61M03DependencyId
- postApiV61M03Dependency
- getApiV61M04Health
- getApiV61M04Dashboard
- postApiV61M04Search
- postApiV61M04ActionsValidate
- postApiV61M04ActionsApprove
- getApiV61M04Audit
- getApiV61M04EventId
- postApiV61M04Event
- getApiV61M04TaskId
- postApiV61M04Task
- getApiV61M04WorkqueueId
- postApiV61M04Workqueue
- getApiV61M04AssignmentruleId
- postApiV61M04Assignmentrule
- getApiV61M04SlaId
- postApiV61M04Sla
- getApiV61M04EscalationId
- postApiV61M04Escalation
- getApiV61M05Health
- getApiV61M05Dashboard
- postApiV61M05Search
- postApiV61M05ActionsValidate
- postApiV61M05ActionsApprove
- getApiV61M05Audit
- getApiV61M05PanelId
- postApiV61M05Panel
- getApiV61M05AttributionId
- postApiV61M05Attribution
- getApiV61M05RisktierId
- postApiV61M05Risktier
- getApiV61M05CaregapId
- postApiV61M05Caregap
- getApiV61M05OutreachcampaignId
- postApiV61M05Outreachcampaign
- getApiV61M05OutreachattemptId
- postApiV61M05Outreachattempt
- getApiV61M06Health
- getApiV61M06Dashboard
- postApiV61M06Search
- postApiV61M06ActionsValidate
- postApiV61M06ActionsApprove
- getApiV61M06Audit
- getApiV61M06ScheduletemplateId
- postApiV61M06Scheduletemplate
- getApiV61M06SlotId
- postApiV61M06Slot
- getApiV61M06AppointmentrequestId
- postApiV61M06Appointmentrequest
- getApiV61M06VisittypeId
- postApiV61M06Visittype
- getApiV61M06ModalityId
- postApiV61M06Modality
- getApiV61M06SlotrecommendationId
- postApiV61M06Slotrecommendation
- getApiV61M07Health
- getApiV61M07Dashboard
- postApiV61M07Search
- postApiV61M07ActionsValidate
- postApiV61M07ActionsApprove
- getApiV61M07Audit
- getApiV61M07ChartscrubId
- postApiV61M07Chartscrub
- getApiV61M07PrevisitpacketId
- postApiV61M07Previsitpacket
- getApiV61M07HuddleitemId
- postApiV61M07Huddleitem
- getApiV61M07ReadinesslockId
- postApiV61M07Readinesslock
- getApiV61M07DefectId
- postApiV61M07Defect
- getApiV61M07NphandoffId
- postApiV61M07Nphandoff
- getApiV61M08Health
- getApiV61M08Dashboard
- postApiV61M08Search
- postApiV61M08ActionsValidate
- postApiV61M08ActionsApprove
- getApiV61M08Audit
- getApiV61M08RegistrationprofileId
- postApiV61M08Registrationprofile
- getApiV61M08IdentityverificationId
- postApiV61M08Identityverification
- getApiV61M08DuplicatechartcandidateId
- postApiV61M08Duplicatechartcandidate
- getApiV61M08ConsentstatusId
- postApiV61M08Consentstatus
- getApiV61M08GuarantorId
- postApiV61M08Guarantor
- getApiV61M08CommunicationpreferenceId
- postApiV61M08Communicationpreference
- getApiV61M09Health
- getApiV61M09Dashboard
- postApiV61M09Search
- postApiV61M09ActionsValidate
- postApiV61M09ActionsApprove
- getApiV61M09Audit
- getApiV61M09RecordrequestId
- postApiV61M09Recordrequest
- getApiV61M09DocumentreferenceindexId
- postApiV61M09Documentreferenceindex
- getApiV61M09AdteventId
- postApiV61M09Adtevent
- getApiV61M09DiagnosticresultId
- postApiV61M09Diagnosticresult
- getApiV61M09OutsiderecordId
- postApiV61M09Outsiderecord
- getApiV61M09SourcesystemId
- postApiV61M09Sourcesystem
- getApiV61M10Health
- getApiV61M10Dashboard
- postApiV61M10Search
- postApiV61M10ActionsValidate
- postApiV61M10ActionsApprove
- getApiV61M10Audit
- getApiV61M10MedicationcandidateId
- postApiV61M10Medicationcandidate
- getApiV61M10MedicationsourceId
- postApiV61M10Medicationsource
- getApiV61M10FillhistoryId
- postApiV61M10Fillhistory
- getApiV61M10AdherencesignalId
- postApiV61M10Adherencesignal
- getApiV61M10FormularystatusId
- postApiV61M10Formularystatus
- getApiV61M10MedicationreconciliationId
- postApiV61M10Medicationreconciliation
- getApiV61M11Health
- getApiV61M11Dashboard
- postApiV61M11Search
- postApiV61M11ActionsValidate
- postApiV61M11ActionsApprove
- getApiV61M11Audit
- getApiV61M11EligibilitycheckId
- postApiV61M11Eligibilitycheck
- getApiV61M11BenefitsummaryId
- postApiV61M11Benefitsummary
- getApiV61M11PatientestimateId
- postApiV61M11Patientestimate
- getApiV61M11GoodfaithestimateId
- postApiV61M11Goodfaithestimate
- getApiV61M11PaymenttransactionId
- postApiV61M11Paymenttransaction
- getApiV61M11FinancialassistancescreenId
- postApiV61M11Financialassistancescreen
- getApiV61M12Health
- getApiV61M12Dashboard
- postApiV61M12Search
- postApiV61M12ActionsValidate
- postApiV61M12ActionsApprove
- getApiV61M12Audit
- getApiV61M12PayerruleId
- postApiV61M12Payerrule
- getApiV61M12AuthrequirementId
- postApiV61M12Authrequirement
- getApiV61M12AuthorizationrequestId
- postApiV61M12Authorizationrequest
- getApiV61M12AuthorizationdecisionId
- postApiV61M12Authorizationdecision
- getApiV61M12ReferralId
- postApiV61M12Referral
- getApiV61M12MedicalnecessitycheckId
- postApiV61M12Medicalnecessitycheck
- getApiV61M13Health
- getApiV61M13Dashboard
- postApiV61M13Search
- postApiV61M13ActionsValidate
- postApiV61M13ActionsApprove
- getApiV61M13Audit
- getApiV61M13QualitymeasureId
- postApiV61M13Qualitymeasure
- getApiV61M13MeasuredenominatorId
- postApiV61M13Measuredenominator
- getApiV61M13CaregapId
- postApiV61M13Caregap
- getApiV61M13GapstatusId
- postApiV61M13Gapstatus
- getApiV61M13ExclusionId
- postApiV61M13Exclusion
- getApiV61M13DeclinationId
- postApiV61M13Declination
- getApiV61M14Health
- getApiV61M14Dashboard
- postApiV61M14Search
- postApiV61M14ActionsValidate
- postApiV61M14ActionsApprove
- getApiV61M14Audit
- getApiV61M14InfectionriskscreenId
- postApiV61M14Infectionriskscreen
- getApiV61M14PrecautionstatusId
- postApiV61M14Precautionstatus
- getApiV61M14RoomcleanstateId
- postApiV61M14Roomcleanstate
- getApiV61M14CleaningtaskId
- postApiV61M14Cleaningtask
- getApiV61M14PperequirementId
- postApiV61M14Pperequirement
- getApiV61M14ExposurewindowId
- postApiV61M14Exposurewindow
- getApiV61M15Health
- getApiV61M15Dashboard
- postApiV61M15Search
- postApiV61M15ActionsValidate
- postApiV61M15ActionsApprove
- getApiV61M15Audit
- getApiV61M15CareprogramId
- postApiV61M15Careprogram
- getApiV61M15EnrollmentId
- postApiV61M15Enrollment
- getApiV61M15ConsentId
- postApiV61M15Consent
- getApiV61M15CareplanId
- postApiV61M15Careplan
- getApiV61M15MonthlyactivityId
- postApiV61M15Monthlyactivity
- getApiV61M15TimelogId
- postApiV61M15Timelog
- getApiV61M16Health
- getApiV61M16Dashboard
- postApiV61M16Search
- postApiV61M16ActionsValidate
- postApiV61M16ActionsApprove
- getApiV61M16Audit
- getApiV61M16RoomingsessionId
- postApiV61M16Roomingsession
- getApiV61M16AdvancedintakeId
- postApiV61M16Advancedintake
- getApiV61M16VitalsetId
- postApiV61M16Vitalset
- getApiV61M16ScreeningresultId
- postApiV61M16Screeningresult
- getApiV61M16StandingorderactionId
- postApiV61M16Standingorderaction
- getApiV61M16TelehealthpreroomingId
- postApiV61M16Telehealthprerooming
- getApiV61M17Health
- getApiV61M17Dashboard
- postApiV61M17Search
- postApiV61M17ActionsValidate
- postApiV61M17ActionsApprove
- getApiV61M17Audit
- getApiV61M17DecisioncockpitId
- postApiV61M17Decisioncockpit
- getApiV61M17ClinicaldecisionneedId
- postApiV61M17Clinicaldecisionneed
- getApiV61M17HandoffacknowledgmentId
- postApiV61M17Handoffacknowledgment
- getApiV61M17EncountersupportcardId
- postApiV61M17Encountersupportcard
- getApiV61M17SupervisionreviewId
- postApiV61M17Supervisionreview
- getApiV61M17ChartreviewqueueId
- postApiV61M17Chartreviewqueue
- getApiV61M18Health
- getApiV61M18Dashboard
- postApiV61M18Search
- postApiV61M18ActionsValidate
- postApiV61M18ActionsApprove
- getApiV61M18Audit
- getApiV61M18PatientmessageId
- postApiV61M18Patientmessage
- getApiV61M18ConversationId
- postApiV61M18Conversation
- getApiV61M18DigitalformId
- postApiV61M18Digitalform
- getApiV61M18PatientportallinkId
- postApiV61M18Patientportallink
- getApiV61M18PreferenceId
- postApiV61M18Preference
- getApiV61M18RemindercampaignId
- postApiV61M18Remindercampaign
- getApiV61M19Health
- getApiV61M19Dashboard
- postApiV61M19Search
- postApiV61M19ActionsValidate
- postApiV61M19ActionsApprove
- getApiV61M19Audit
- getApiV61M19FlowboardId
- postApiV61M19Flowboard
- getApiV61M19BottleneckId
- postApiV61M19Bottleneck
- getApiV61M19InterventionrecommendationId
- postApiV61M19Interventionrecommendation
- getApiV61M19StaffloadId
- postApiV61M19Staffload
- getApiV61M19RoomassignmentId
- postApiV61M19Roomassignment
- getApiV61M19SchedulesimulationId
- postApiV61M19Schedulesimulation
- getApiV61M20Health
- getApiV61M20Dashboard
- postApiV61M20Search
- postApiV61M20ActionsValidate
- postApiV61M20ActionsApprove
- getApiV61M20Audit
- getApiV61M20RoomId
- postApiV61M20Room
- getApiV61M20RoomcapabilityId
- postApiV61M20Roomcapability
- getApiV61M20EquipmentId
- postApiV61M20Equipment
- getApiV61M20SupplyitemId
- postApiV61M20Supplyitem
- getApiV61M20InventorylevelId
- postApiV61M20Inventorylevel
- getApiV61M20AssettagId
- postApiV61M20Assettag
- getApiV61M21Health
- getApiV61M21Dashboard
- postApiV61M21Search
- postApiV61M21ActionsValidate
- postApiV61M21ActionsApprove
- getApiV61M21Audit
- getApiV61M21ChargecandidateId
- postApiV61M21Chargecandidate
- getApiV61M21ClaimreadinessscoreId
- postApiV61M21Claimreadinessscore
- getApiV61M21CodingpromptId
- postApiV61M21Codingprompt
- getApiV61M21ModifierpromptId
- postApiV61M21Modifierprompt
- getApiV61M21DiagnosisevidenceId
- postApiV61M21Diagnosisevidence
- getApiV61M21RiskadjustmentreviewId
- postApiV61M21Riskadjustmentreview
- getApiV61M22Health
- getApiV61M22Dashboard
- postApiV61M22Dashboard
- postApiV61M22Search
- postApiV61M22ActionsValidate
- postApiV61M22ActionsApprove
- getApiV61M22Audit
- getApiV61M22DashboardId
- getApiV61M22MetricId
- postApiV61M22Metric
- getApiV61M22KpiId
- postApiV61M22Kpi
- getApiV61M22CohortId
- postApiV61M22Cohort
- getApiV61M22BenchmarkId
- postApiV61M22Benchmark
- getApiV61M22OutcomemeasureId
- postApiV61M22Outcomemeasure
- getApiV61M23Health
- getApiV61M23Dashboard
- postApiV61M23Search
- postApiV61M23ActionsValidate
- postApiV61M23ActionsApprove
- getApiV61M23Audit
- getApiV61M23AiagentId
- postApiV61M23Aiagent
- getApiV61M23PrompttemplateId
- postApiV61M23Prompttemplate
- getApiV61M23ToolId
- postApiV61M23Tool
- getApiV61M23ToolinvocationId
- postApiV61M23Toolinvocation
- getApiV61M23RagcorpusId
- postApiV61M23Ragcorpus
- getApiV61M23CitationId
- postApiV61M23Citation
- getApiV61M24Health
- getApiV61M24Dashboard
- postApiV61M24Search
- postApiV61M24ActionsValidate
- postApiV61M24ActionsApprove
- getApiV61M24Audit
- getApiV61M24ModelcardId
- postApiV61M24Modelcard
- getApiV61M24RiskassessmentId
- postApiV61M24Riskassessment
- getApiV61M24DsirecordId
- postApiV61M24Dsirecord
- getApiV61M24EvaluationmetricId
- postApiV61M24Evaluationmetric
- getApiV61M24BiastestId
- postApiV61M24Biastest
- getApiV61M24DriftsignalId
- postApiV61M24Driftsignal
- getApiV61M25Health
- getApiV61M25Dashboard
- postApiV61M25Search
- postApiV61M25ActionsValidate
- postApiV61M25ActionsApprove
- getApiV61M25Audit
- getApiV61M25IntegrationendpointId
- postApiV61M25Integrationendpoint
- getApiV61M25ConnectorId
- postApiV61M25Connector
- getApiV61M25FhirmappingId
- postApiV61M25Fhirmapping
- getApiV61M25Hl7MessageId
- postApiV61M25Hl7Message
- getApiV61M25X12TransactionId
- postApiV61M25X12Transaction
- getApiV61M25WebhooksubscriptionId
- postApiV61M25Webhooksubscription
- getApiV61M26Health
- getApiV61M26Dashboard
- postApiV61M26Search
- postApiV61M26ActionsValidate
- postApiV61M26ActionsApprove
- getApiV61M26Audit
- getApiV61M26DatasetId
- postApiV61M26Dataset
- getApiV61M26DataproductId
- postApiV61M26Dataproduct
- getApiV61M26KnowledgegraphnodeId
- postApiV61M26Knowledgegraphnode
- getApiV61M26KnowledgegraphedgeId
- postApiV61M26Knowledgegraphedge
- getApiV61M26SearchindexId
- postApiV61M26Searchindex
- getApiV61M26VectorindexId
- postApiV61M26Vectorindex
- getApiV61M27Health
- getApiV61M27Dashboard
- postApiV61M27Search
- postApiV61M27ActionsValidate
- postApiV61M27ActionsApprove
- getApiV61M27Audit
- getApiV61M27TelehealthsessionId
- postApiV61M27Telehealthsession
- getApiV61M27VirtualroomingId
- postApiV61M27Virtualrooming
- getApiV61M27RemotedeviceId
- postApiV61M27Remotedevice
- getApiV61M27DevicereadingId
- postApiV61M27Devicereading
- getApiV61M27AlertthresholdId
- postApiV61M27Alertthreshold
- getApiV61M27RpmepisodeId
- postApiV61M27Rpmepisode
- getApiV61M28Health
- getApiV61M28Dashboard
- postApiV61M28Search
- postApiV61M28ActionsValidate
- postApiV61M28ActionsApprove
- getApiV61M28Audit
- getApiV61M28RuleId
- postApiV61M28Rule
- getApiV61M28RulesetId
- postApiV61M28Ruleset
- getApiV61M28ConditionId
- postApiV61M28Condition
- getApiV61M28ActionId
- postApiV61M28Action
- getApiV61M28RuletestcaseId
- postApiV61M28Ruletestcase
- getApiV61M28PolicysourceId
- postApiV61M28Policysource
- getApiV61M29Health
- getApiV61M29Dashboard
- postApiV61M29Search
- postApiV61M29ActionsValidate
- postApiV61M29ActionsApprove
- getApiV61M29Audit
- getApiV61M29DefectId
- postApiV61M29Defect
- getApiV61M29RootcauseId
- postApiV61M29Rootcause
- getApiV61M29CorrectiveactionId
- postApiV61M29Correctiveaction
- getApiV61M29TrainingmoduleId
- postApiV61M29Trainingmodule
- getApiV61M29CompetencyId
- postApiV61M29Competency
- getApiV61M29PlaybookId
- postApiV61M29Playbook
- getApiV61M00ServiceLineId
- patchApiV61M00ServiceLineId
- postApiV61M00ServiceLine
- getApiV61M00CarePodId
- patchApiV61M00CarePodId
- postApiV61M00CarePod
- getApiV61M00FeatureFlagId
- patchApiV61M00FeatureFlagId
- postApiV61M00FeatureFlag
- getApiV61M00ConfigurationProfileId
- patchApiV61M00ConfigurationProfileId
- postApiV61M00ConfigurationProfile
- getApiV61M00PolicyVersionId
- patchApiV61M00PolicyVersionId
- postApiV61M00PolicyVersion
- getApiV61M00RoleBundleId
- patchApiV61M00RoleBundleId
- postApiV61M00RoleBundle
- getApiV61M01AttributePolicyId
- patchApiV61M01AttributePolicyId
- postApiV61M01AttributePolicy
- getApiV61M01ConsentArtifactId
- patchApiV61M01ConsentArtifactId
- postApiV61M01ConsentArtifact
- getApiV61M01CaregiverAccessId
- patchApiV61M01CaregiverAccessId
- postApiV61M01CaregiverAccess
- getApiV61M01BreakGlassEventId
- patchApiV61M01BreakGlassEventId
- postApiV61M01BreakGlassEvent
- getApiV61M01AuditLogId
- patchApiV61M01AuditLogId
- postApiV61M01AuditLog
- getApiV61M02RtlsTagId
- patchApiV61M02RtlsTagId
- postApiV61M02RtlsTag
- getApiV61M02RtlsAnchorId
- patchApiV61M02RtlsAnchorId
- postApiV61M02RtlsAnchor
- getApiV61M02LocationPingId
- patchApiV61M02LocationPingId
- postApiV61M02LocationPing
- getApiV61M02SemanticLocationId
- patchApiV61M02SemanticLocationId
- postApiV61M02SemanticLocation
- getApiV61M02RoomStateId
- patchApiV61M02RoomStateId
- postApiV61M02RoomState
- getApiV61M02AssetStateId
- patchApiV61M02AssetStateId
- postApiV61M02AssetState
- getApiV61M02DwellIntervalId
- patchApiV61M02DwellIntervalId
- postApiV61M02DwellInterval
- getApiV61M02FlowSignalId
- patchApiV61M02FlowSignalId
- postApiV61M02FlowSignal
- getApiV61M03VisitGraphId
- patchApiV61M03VisitGraphId
- postApiV61M03VisitGraph
- getApiV61M03ReadinessScoreId
- patchApiV61M03ReadinessScoreId
- postApiV61M03ReadinessScore
- getApiV61M03ReadinessDomainId
- patchApiV61M03ReadinessDomainId
- postApiV61M03ReadinessDomain
- getApiV61M03BlockingIssueId
- patchApiV61M03BlockingIssueId
- postApiV61M03BlockingIssue
- getApiV61M03SourceLinkId
- patchApiV61M03SourceLinkId
- postApiV61M03SourceLink
- getApiV61M03ConfidenceScoreId
- patchApiV61M03ConfidenceScoreId
- postApiV61M03ConfidenceScore
- getApiV61M03DecisionNeededId
- patchApiV61M03DecisionNeededId
- postApiV61M03DecisionNeeded
- getApiV61M04WorkflowDefinitionId
- patchApiV61M04WorkflowDefinitionId
- postApiV61M04WorkflowDefinition
- getApiV61M04WorkflowRunId
- patchApiV61M04WorkflowRunId
- postApiV61M04WorkflowRun
- getApiV61M04QueueId
- patchApiV61M04QueueId
- postApiV61M04Queue
- getApiV61M04SlaPolicyId
- patchApiV61M04SlaPolicyId
- postApiV61M04SlaPolicy
- getApiV61M04EscalationRuleId
- patchApiV61M04EscalationRuleId
- postApiV61M04EscalationRule
- getApiV61M04TaskAssignmentId
- patchApiV61M04TaskAssignmentId
- postApiV61M04TaskAssignment
- getApiV61M04TaskOutcomeId
- patchApiV61M04TaskOutcomeId
- postApiV61M04TaskOutcome
- getApiV61M05PanelPatientId
- patchApiV61M05PanelPatientId
- postApiV61M05PanelPatient
- getApiV61M05RiskTierId
- patchApiV61M05RiskTierId
- postApiV61M05RiskTier
- getApiV61M05OutreachCampaignId
- patchApiV61M05OutreachCampaignId
- postApiV61M05OutreachCampaign
- getApiV61M05OutreachAttemptId
- patchApiV61M05OutreachAttemptId
- postApiV61M05OutreachAttempt
- getApiV61M05RecallReasonId
- patchApiV61M05RecallReasonId
- postApiV61M05RecallReason
- getApiV61M05BarrierId
- patchApiV61M05BarrierId
- postApiV61M05Barrier
- getApiV61M05CampaignOutcomeId
- patchApiV61M05CampaignOutcomeId
- postApiV61M05CampaignOutcome
- getApiV61M06ScheduleTemplateId
- patchApiV61M06ScheduleTemplateId
- postApiV61M06ScheduleTemplate
- getApiV61M06AppointmentRequestId
- patchApiV61M06AppointmentRequestId
- postApiV61M06AppointmentRequest
- getApiV61M06VisitTypeDecisionId
- patchApiV61M06VisitTypeDecisionId
- postApiV61M06VisitTypeDecision
- getApiV61M06CapacityBlockId
- patchApiV61M06CapacityBlockId
- postApiV61M06CapacityBlock
- getApiV61M06ContinuityRuleId
- patchApiV61M06ContinuityRuleId
- postApiV61M06ContinuityRule
- getApiV61M06ScheduleRiskId
- patchApiV61M06ScheduleRiskId
- postApiV61M06ScheduleRisk
- getApiV61M07PreVisitPlanId
- patchApiV61M07PreVisitPlanId
- postApiV61M07PreVisitPlan
- getApiV61M07ChartScrubId
- patchApiV61M07ChartScrubId
- postApiV61M07ChartScrub
- getApiV61M07HuddleItemId
- patchApiV61M07HuddleItemId
- postApiV61M07HuddleItem
- getApiV61M07ReadinessLockId
- patchApiV61M07ReadinessLockId
- postApiV61M07ReadinessLock
- getApiV61M07HandoffPacketId
- patchApiV61M07HandoffPacketId
- postApiV61M07HandoffPacket
- getApiV61M07VisitPrepTaskId
- patchApiV61M07VisitPrepTaskId
- postApiV61M07VisitPrepTask
- getApiV61M07PreVisitDefectId
- patchApiV61M07PreVisitDefectId
- postApiV61M07PreVisitDefect
- getApiV61M08RegistrationPacketId
- patchApiV61M08RegistrationPacketId
- postApiV61M08RegistrationPacket
- getApiV61M08IdentityVerificationId
- patchApiV61M08IdentityVerificationId
- postApiV61M08IdentityVerification
- getApiV61M08DemographicUpdateId
- patchApiV61M08DemographicUpdateId
- postApiV61M08DemographicUpdate
- getApiV61M08ConsentStatusId
- patchApiV61M08ConsentStatusId
- postApiV61M08ConsentStatus
- getApiV61M08CheckInEventId
- patchApiV61M08CheckInEventId
- postApiV61M08CheckInEvent
- getApiV61M08FrontDeskExceptionId
- patchApiV61M08FrontDeskExceptionId
- postApiV61M08FrontDeskException
- getApiV61M09ExternalRecordRequestId
- patchApiV61M09ExternalRecordRequestId
- postApiV61M09ExternalRecordRequest
- getApiV61M09DocumentReferenceIndexId
- patchApiV61M09DocumentReferenceIndexId
- postApiV61M09DocumentReferenceIndex
- getApiV61M09AdtEventId
- patchApiV61M09AdtEventId
- postApiV61M09AdtEvent
- getApiV61M09DiagnosticResultId
- patchApiV61M09DiagnosticResultId
- postApiV61M09DiagnosticResult
- getApiV61M09MissingRecordTaskId
- patchApiV61M09MissingRecordTaskId
- postApiV61M09MissingRecordTask
- getApiV61M09SourceSummaryId
- patchApiV61M09SourceSummaryId
- postApiV61M09SourceSummary
- getApiV61M10MedicationProfileId
- patchApiV61M10MedicationProfileId
- postApiV61M10MedicationProfile
- getApiV61M10MedicationSourceId
- patchApiV61M10MedicationSourceId
- postApiV61M10MedicationSource
- getApiV61M10MedDiscrepancyId
- patchApiV61M10MedDiscrepancyId
- postApiV61M10MedDiscrepancy
- getApiV61M10FillHistoryId
- patchApiV61M10FillHistoryId
- postApiV61M10FillHistory
- getApiV61M10AdherenceSignalId
- patchApiV61M10AdherenceSignalId
- postApiV61M10AdherenceSignal
- getApiV61M10FormularyCheckId
- patchApiV61M10FormularyCheckId
- postApiV61M10FormularyCheck
- getApiV61M10PharmacyTaskId
- patchApiV61M10PharmacyTaskId
- postApiV61M10PharmacyTask
- getApiV61M11EligibilityCheckId
- patchApiV61M11EligibilityCheckId
- postApiV61M11EligibilityCheck
- getApiV61M11BenefitSnapshotId
- patchApiV61M11BenefitSnapshotId
- postApiV61M11BenefitSnapshot
- getApiV61M11EstimateId
- patchApiV61M11EstimateId
- postApiV61M11Estimate
- getApiV61M11GoodFaithEstimateId
- patchApiV61M11GoodFaithEstimateId
- postApiV61M11GoodFaithEstimate
- getApiV61M11PaymentIntentId
- patchApiV61M11PaymentIntentId
- postApiV61M11PaymentIntent
- getApiV61M11FinancialAssistanceScreenId
- patchApiV61M11FinancialAssistanceScreenId
- postApiV61M11FinancialAssistanceScreen
- getApiV61M11RcmExceptionId
- patchApiV61M11RcmExceptionId
- postApiV61M11RcmException
- getApiV61M12PayerRuleId
- patchApiV61M12PayerRuleId
- postApiV61M12PayerRule
- getApiV61M12AuthorizationRequestId
- patchApiV61M12AuthorizationRequestId
- postApiV61M12AuthorizationRequest
- getApiV61M12ReferralRequestId
- patchApiV61M12ReferralRequestId
- postApiV61M12ReferralRequest
- getApiV61M12MedicalNecessityCheckId
- patchApiV61M12MedicalNecessityCheckId
- postApiV61M12MedicalNecessityCheck
- getApiV61M12PayerDecisionId
- patchApiV61M12PayerDecisionId
- postApiV61M12PayerDecision
- getApiV61M12AppealId
- patchApiV61M12AppealId
- postApiV61M12Appeal
- getApiV61M12DenialRootCauseId
- patchApiV61M12DenialRootCauseId
- postApiV61M12DenialRootCause
- getApiV61M13MeasureId
- patchApiV61M13MeasureId
- postApiV61M13Measure
- getApiV61M13MeasureVersionId
- patchApiV61M13MeasureVersionId
- postApiV61M13MeasureVersion
- getApiV61M13CareGapId
- patchApiV61M13CareGapId
- postApiV61M13CareGap
- getApiV61M13GapClassificationId
- patchApiV61M13GapClassificationId
- postApiV61M13GapClassification
- getApiV61M13QualityActionId
- patchApiV61M13QualityActionId
- postApiV61M13QualityAction
- getApiV61M13ExclusionEvidenceId
- patchApiV61M13ExclusionEvidenceId
- postApiV61M13ExclusionEvidence
- getApiV61M13OutcomeMetricId
- patchApiV61M13OutcomeMetricId
- postApiV61M13OutcomeMetric
- getApiV61M14InfectionScreenId
- patchApiV61M14InfectionScreenId
- postApiV61M14InfectionScreen
- getApiV61M14PrecautionLevelId
- patchApiV61M14PrecautionLevelId
- postApiV61M14PrecautionLevel
- getApiV61M14RoomCleanStateId
- patchApiV61M14RoomCleanStateId
- postApiV61M14RoomCleanState
- getApiV61M14CleaningTaskId
- patchApiV61M14CleaningTaskId
- postApiV61M14CleaningTask
- getApiV61M14PpeRequirementId
- patchApiV61M14PpeRequirementId
- postApiV61M14PpeRequirement
- getApiV61M14EquipmentCleanStateId
- patchApiV61M14EquipmentCleanStateId
- postApiV61M14EquipmentCleanState
- getApiV61M14ExposureWindowId
- patchApiV61M14ExposureWindowId
- postApiV61M14ExposureWindow
- getApiV61M15CareProgramCandidateId
- patchApiV61M15CareProgramCandidateId
- postApiV61M15CareProgramCandidate
- getApiV61M15CareProgramEnrollmentId
- patchApiV61M15CareProgramEnrollmentId
- postApiV61M15CareProgramEnrollment
- getApiV61M15ConsentRecordId
- patchApiV61M15ConsentRecordId
- postApiV61M15ConsentRecord
- getApiV61M15CarePlanId
- patchApiV61M15CarePlanId
- postApiV61M15CarePlan
- getApiV61M15CareManagementActivityId
- patchApiV61M15CareManagementActivityId
- postApiV61M15CareManagementActivity
- getApiV61M15MonthlyServicePeriodId
- patchApiV61M15MonthlyServicePeriodId
- postApiV61M15MonthlyServicePeriod
- getApiV61M15DuplicateBillingRiskId
- patchApiV61M15DuplicateBillingRiskId
- postApiV61M15DuplicateBillingRisk
- getApiV61M16RoomingSessionId
- patchApiV61M16RoomingSessionId
- postApiV61M16RoomingSession
- getApiV61M16VitalSetId
- patchApiV61M16VitalSetId
- postApiV61M16VitalSet
- getApiV61M16ScreeningResultId
- patchApiV61M16ScreeningResultId
- postApiV61M16ScreeningResult
- getApiV61M16StandingOrderActionId
- patchApiV61M16StandingOrderActionId
- postApiV61M16StandingOrderAction
- getApiV61M16TelehealthPreRoomingId
- patchApiV61M16TelehealthPreRoomingId
- postApiV61M16TelehealthPreRooming
- getApiV61M16NpHandoffId
- patchApiV61M16NpHandoffId
- postApiV61M16NpHandoff
- getApiV61M17NpDecisionViewId
- patchApiV61M17NpDecisionViewId
- postApiV61M17NpDecisionView
- getApiV61M17EncounterSupportPromptId
- patchApiV61M17EncounterSupportPromptId
- postApiV61M17EncounterSupportPrompt
- getApiV61M17SupervisionPolicyId
- patchApiV61M17SupervisionPolicyId
- postApiV61M17SupervisionPolicy
- getApiV61M17ChartReviewCaseId
- patchApiV61M17ChartReviewCaseId
- postApiV61M17ChartReviewCase
- getApiV61M17MedicalDirectorReviewId
- patchApiV61M17MedicalDirectorReviewId
- postApiV61M17MedicalDirectorReview
- getApiV61M17DecisionTraceId
- patchApiV61M17DecisionTraceId
- postApiV61M17DecisionTrace
- getApiV61M18EngagementPreferenceId
- patchApiV61M18EngagementPreferenceId
- postApiV61M18EngagementPreference
- getApiV61M18MessageThreadId
- patchApiV61M18MessageThreadId
- postApiV61M18MessageThread
- getApiV61M18FormSessionId
- patchApiV61M18FormSessionId
- postApiV61M18FormSession
- getApiV61M18PatientInstructionId
- patchApiV61M18PatientInstructionId
- postApiV61M18PatientInstruction
- getApiV61M18WaitUpdateId
- patchApiV61M18WaitUpdateId
- postApiV61M18WaitUpdate
- getApiV61M18DigitalAccessBarrierId
- patchApiV61M18DigitalAccessBarrierId
- postApiV61M18DigitalAccessBarrier
- getApiV61M19FlowSnapshotId
- patchApiV61M19FlowSnapshotId
- postApiV61M19FlowSnapshot
- getApiV61M19DelayPredictionId
- patchApiV61M19DelayPredictionId
- postApiV61M19DelayPrediction
- getApiV61M19OptimizationRecommendationId
- patchApiV61M19OptimizationRecommendationId
- postApiV61M19OptimizationRecommendation
- getApiV61M19InterventionId
- patchApiV61M19InterventionId
- postApiV61M19Intervention
- getApiV61M19StaffLoadId
- patchApiV61M19StaffLoadId
- postApiV61M19StaffLoad
- getApiV61M19CapacitySimulationId
- patchApiV61M19CapacitySimulationId
- postApiV61M19CapacitySimulation
- getApiV61M20RoomCapabilityId
- patchApiV61M20RoomCapabilityId
- postApiV61M20RoomCapability
- getApiV61M20AssetId
- patchApiV61M20AssetId
- postApiV61M20Asset
- getApiV61M20AssetAssignmentId
- patchApiV61M20AssetAssignmentId
- postApiV61M20AssetAssignment
- getApiV61M20SupplyItemId
- patchApiV61M20SupplyItemId
- postApiV61M20SupplyItem
- getApiV61M20InventoryLevelId
- patchApiV61M20InventoryLevelId
- postApiV61M20InventoryLevel
- getApiV61M20MaintenanceTaskId
- patchApiV61M20MaintenanceTaskId
- postApiV61M20MaintenanceTask
- getApiV61M20EquipmentUseEventId
- patchApiV61M20EquipmentUseEventId
- postApiV61M20EquipmentUseEvent
- getApiV61M21ChargeCandidateId
- patchApiV61M21ChargeCandidateId
- postApiV61M21ChargeCandidate
- getApiV61M21ClaimReadinessScoreId
- patchApiV61M21ClaimReadinessScoreId
- postApiV61M21ClaimReadinessScore
- getApiV61M21DocumentationHoldId
- patchApiV61M21DocumentationHoldId
- postApiV61M21DocumentationHold
- getApiV61M21ModifierPromptId
- patchApiV61M21ModifierPromptId
- postApiV61M21ModifierPrompt
- getApiV61M21CodingReviewId
- patchApiV61M21CodingReviewId
- postApiV61M21CodingReview
- getApiV61M21DenialCaseId
- patchApiV61M21DenialCaseId
- postApiV61M21DenialCase
- getApiV61M21DenialFixId
- patchApiV61M21DenialFixId
- postApiV61M21DenialFix
- getApiV61M22MetricDefinitionId
- patchApiV61M22MetricDefinitionId
- postApiV61M22MetricDefinition
- getApiV61M22MetricValueId
- patchApiV61M22MetricValueId
- postApiV61M22MetricValue
- getApiV61M22EquityStratifierId
- patchApiV61M22EquityStratifierId
- postApiV61M22EquityStratifier
- getApiV61M22InsightId
- patchApiV61M22InsightId
- postApiV61M22Insight
- getApiV61M23AiAgentId
- patchApiV61M23AiAgentId
- postApiV61M23AiAgent
- getApiV61M23PromptTemplateId
- patchApiV61M23PromptTemplateId
- postApiV61M23PromptTemplate
- getApiV61M23RagCorpusId
- patchApiV61M23RagCorpusId
- postApiV61M23RagCorpus
- getApiV61M23ToolCallId
- patchApiV61M23ToolCallId
- postApiV61M23ToolCall
- getApiV61M23AiOutputId
- patchApiV61M23AiOutputId
- postApiV61M23AiOutput
- getApiV61M23HumanReviewId
- patchApiV61M23HumanReviewId
- postApiV61M23HumanReview
- getApiV61M23ModelEvaluationId
- patchApiV61M23ModelEvaluationId
- postApiV61M23ModelEvaluation
- getApiV61M23AiAuditLogId
- patchApiV61M23AiAuditLogId
- postApiV61M23AiAuditLog
- getApiV61M24ModelCardId
- patchApiV61M24ModelCardId
- postApiV61M24ModelCard
- getApiV61M24AiRiskAssessmentId
- patchApiV61M24AiRiskAssessmentId
- postApiV61M24AiRiskAssessment
- getApiV61M24GovernanceReviewId
- patchApiV61M24GovernanceReviewId
- postApiV61M24GovernanceReview
- getApiV61M24ComplianceEvidencePackId
- patchApiV61M24ComplianceEvidencePackId
- postApiV61M24ComplianceEvidencePack
- getApiV61M24RegulatoryBoundaryId
- patchApiV61M24RegulatoryBoundaryId
- postApiV61M24RegulatoryBoundary
- getApiV61M24SafetyIncidentId
- patchApiV61M24SafetyIncidentId
- postApiV61M24SafetyIncident
- getApiV61M25IntegrationConnectionId
- patchApiV61M25IntegrationConnectionId
- postApiV61M25IntegrationConnection
- getApiV61M25AdapterId
- patchApiV61M25AdapterId
- postApiV61M25Adapter
- getApiV61M25MappingProfileId
- patchApiV61M25MappingProfileId
- postApiV61M25MappingProfile
- getApiV61M25SyncJobId
- patchApiV61M25SyncJobId
- postApiV61M25SyncJob
- getApiV61M25WebhookSubscriptionId
- patchApiV61M25WebhookSubscriptionId
- postApiV61M25WebhookSubscription
- getApiV61M25DeadLetterEventId
- patchApiV61M25DeadLetterEventId
- postApiV61M25DeadLetterEvent
- getApiV61M25IntegrationErrorId
- patchApiV61M25IntegrationErrorId
- postApiV61M25IntegrationError
- getApiV61M26CanonicalEntityId
- patchApiV61M26CanonicalEntityId
- postApiV61M26CanonicalEntity
- getApiV61M26GraphNodeId
- patchApiV61M26GraphNodeId
- postApiV61M26GraphNode
- getApiV61M26GraphEdgeId
- patchApiV61M26GraphEdgeId
- postApiV61M26GraphEdge
- getApiV61M26EventEnvelopeId
- patchApiV61M26EventEnvelopeId
- postApiV61M26EventEnvelope
- getApiV61M26DataLineageRecordId
- patchApiV61M26DataLineageRecordId
- postApiV61M26DataLineageRecord
- getApiV61M26RetentionPolicyId
- patchApiV61M26RetentionPolicyId
- postApiV61M26RetentionPolicy
- getApiV61M26SearchIndexRecordId
- patchApiV61M26SearchIndexRecordId
- postApiV61M26SearchIndexRecord
- getApiV61M27TelehealthSessionId
- patchApiV61M27TelehealthSessionId
- postApiV61M27TelehealthSession
- getApiV61M27VirtualRoomingChecklistId
- patchApiV61M27VirtualRoomingChecklistId
- postApiV61M27VirtualRoomingChecklist
- getApiV61M27RemoteDeviceId
- patchApiV61M27RemoteDeviceId
- postApiV61M27RemoteDevice
- getApiV61M27DeviceReadingId
- patchApiV61M27DeviceReadingId
- postApiV61M27DeviceReading
- getApiV61M27RemoteAlertId
- patchApiV61M27RemoteAlertId
- postApiV61M27RemoteAlert
- getApiV61M27HybridVisitConversionId
- patchApiV61M27HybridVisitConversionId
- postApiV61M27HybridVisitConversion
- getApiV61M28RuleSetId
- patchApiV61M28RuleSetId
- postApiV61M28RuleSet
- getApiV61M28RuleConditionId
- patchApiV61M28RuleConditionId
- postApiV61M28RuleCondition
- getApiV61M28RuleActionId
- patchApiV61M28RuleActionId
- postApiV61M28RuleAction
- getApiV61M28RuleSimulationId
- patchApiV61M28RuleSimulationId
- postApiV61M28RuleSimulation
- getApiV61M28RuleDecisionTraceId
- patchApiV61M28RuleDecisionTraceId
- postApiV61M28RuleDecisionTrace
- getApiV61M28ApprovalRecordId
- patchApiV61M28ApprovalRecordId
- postApiV61M28ApprovalRecord
- getApiV61M29RootCauseId
- patchApiV61M29RootCauseId
- postApiV61M29RootCause
- getApiV61M29ImprovementActionId
- patchApiV61M29ImprovementActionId
- postApiV61M29ImprovementAction
- getApiV61M29TrainingModuleId
- patchApiV61M29TrainingModuleId
- postApiV61M29TrainingModule
- getApiV61M29ReliabilityMetricId
- patchApiV61M29ReliabilityMetricId
- postApiV61M29ReliabilityMetric
- getApiV61M29ReviewMeetingId
- patchApiV61M29ReviewMeetingId
- postApiV61M29ReviewMeeting
- getApiV61M30Health
- getApiV61M30Dashboard
- postApiV61M30Search
- postApiV61M30ActionsValidate
- postApiV61M30ActionsApprove
- getApiV61M30ServicePlaybookId
- patchApiV61M30ServicePlaybookId
- postApiV61M30ServicePlaybook
- getApiV61M30ServiceChecklistId
- patchApiV61M30ServiceChecklistId
- postApiV61M30ServiceChecklist
- getApiV61M30ServiceStateId
- patchApiV61M30ServiceStateId
- postApiV61M30ServiceState
- getApiV61M30PlaybookVersionId
- patchApiV61M30PlaybookVersionId
- postApiV61M30PlaybookVersion
- getApiV61M30ServiceOpportunityId
- patchApiV61M30ServiceOpportunityId
- postApiV61M30ServiceOpportunity
- getApiV61M30ServiceDefectId
- patchApiV61M30ServiceDefectId
- postApiV61M30ServiceDefect
- getApiV61M30PlaybookTestFixtureId
- patchApiV61M30PlaybookTestFixtureId
- postApiV61M30PlaybookTestFixture
- getApiV61M31Health
- getApiV61M31Dashboard
- postApiV61M31Search
- postApiV61M31ActionsValidate
- postApiV61M31ActionsApprove
- getApiV61M31SpecialtyPackId
- patchApiV61M31SpecialtyPackId
- postApiV61M31SpecialtyPack
- getApiV61M31SpecialtyWorkflowId
- patchApiV61M31SpecialtyWorkflowId
- postApiV61M31SpecialtyWorkflow
- getApiV61M31SpecialtyRuleBundleId
- patchApiV61M31SpecialtyRuleBundleId
- postApiV61M31SpecialtyRuleBundle
- getApiV61M31SpecialtyFixtureId
- patchApiV61M31SpecialtyFixtureId
- postApiV61M31SpecialtyFixture
- getApiV61M31SpecialtyPackVersionId
- patchApiV61M31SpecialtyPackVersionId
- postApiV61M31SpecialtyPackVersion
- getApiV61M31SpecialtyConfigurationId
- patchApiV61M31SpecialtyConfigurationId
- postApiV61M31SpecialtyConfiguration
- getApiV61M31SpecialtyDeploymentId
- patchApiV61M31SpecialtyDeploymentId
- postApiV61M31SpecialtyDeployment
- getApiV61M32Health
- getApiV61M32Dashboard
- postApiV61M32Search
- postApiV61M32ActionsValidate
- postApiV61M32ActionsApprove
- getApiV61M32SupervisionRelationshipId
- patchApiV61M32SupervisionRelationshipId
- postApiV61M32SupervisionRelationship
- getApiV61M32ChartReviewQueueId
- patchApiV61M32ChartReviewQueueId
- postApiV61M32ChartReviewQueue
- getApiV61M32ChartReviewId
- patchApiV61M32ChartReviewId
- postApiV61M32ChartReview
- getApiV61M32CredentialRecordId
- patchApiV61M32CredentialRecordId
- postApiV61M32CredentialRecord
- getApiV61M32CollaborationAgreementId
- patchApiV61M32CollaborationAgreementId
- postApiV61M32CollaborationAgreement
- getApiV61M32MedicalDirectorReviewId
- patchApiV61M32MedicalDirectorReviewId
- postApiV61M32MedicalDirectorReview
- getApiV61M32ScopePolicyId
- patchApiV61M32ScopePolicyId
- postApiV61M32ScopePolicy
- getApiV61M33Health
- getApiV61M33Dashboard
- postApiV61M33Search
- postApiV61M33ActionsValidate
- postApiV61M33ActionsApprove
- getApiV61M33ValueBasedContractId
- patchApiV61M33ValueBasedContractId
- postApiV61M33ValueBasedContract
- getApiV61M33AttributionRecordId
- patchApiV61M33AttributionRecordId
- postApiV61M33AttributionRecord
- getApiV61M33PayerGapFileId
- patchApiV61M33PayerGapFileId
- postApiV61M33PayerGapFile
- getApiV61M33ContractMeasureId
- patchApiV61M33ContractMeasureId
- postApiV61M33ContractMeasure
- getApiV61M33RiskEvidenceId
- patchApiV61M33RiskEvidenceId
- postApiV61M33RiskEvidence
- getApiV61M33PerformanceSnapshotId
- patchApiV61M33PerformanceSnapshotId
- postApiV61M33PerformanceSnapshot
- getApiV61M33PayerExportId
- patchApiV61M33PayerExportId
- postApiV61M33PayerExport
- getApiV61M34Health
- getApiV61M34Dashboard
- postApiV61M34Search
- postApiV61M34ActionsValidate
- postApiV61M34ActionsApprove
- getApiV61M34DeveloperSandboxId
- patchApiV61M34DeveloperSandboxId
- postApiV61M34DeveloperSandbox
- getApiV61M34FixturePatientId
- patchApiV61M34FixturePatientId
- postApiV61M34FixturePatient
- getApiV61M34SchemaRegistryEntryId
- patchApiV61M34SchemaRegistryEntryId
- postApiV61M34SchemaRegistryEntry
- getApiV61M34ContractArtifactId
- patchApiV61M34ContractArtifactId
- postApiV61M34ContractArtifact
- getApiV61M34SdkBuildId
- patchApiV61M34SdkBuildId
- postApiV61M34SdkBuild
- getApiV61M34EventReplayJobId
- patchApiV61M34EventReplayJobId
- postApiV61M34EventReplayJob
- getApiV61M34CodexTaskRunId
- patchApiV61M34CodexTaskRunId
- postApiV61M34CodexTaskRun
- getApiV61M35Health
- getApiV61M35Dashboard
- postApiV61M35Search
- postApiV61M35ActionsValidate
- postApiV61M35ActionsApprove
- getApiV61M35SecurityIncidentId
- patchApiV61M35SecurityIncidentId
- postApiV61M35SecurityIncident
- getApiV61M35DowntimeEventId
- patchApiV61M35DowntimeEventId
- postApiV61M35DowntimeEvent
- getApiV61M35BackupJobId
- patchApiV61M35BackupJobId
- postApiV61M35BackupJob
- getApiV61M35RestoreTestId
- patchApiV61M35RestoreTestId
- postApiV61M35RestoreTest
- getApiV61M35VulnerabilityFindingId
- patchApiV61M35VulnerabilityFindingId
- postApiV61M35VulnerabilityFinding
- getApiV61M35SecretRotationId
- patchApiV61M35SecretRotationId
- postApiV61M35SecretRotation
- getApiV61M35AuditExportId
- patchApiV61M35AuditExportId
- postApiV61M35AuditExport

## Database tables

- aura.tenant
- aura.site
- aura.user_account
- aura.role
- aura.patient
- aura.appointment
- aura.visit
- aura.source_link
- aura.audit_log
- aura.event_store
- aura.ai_output
- aura.rule_version
- aura.m00_tenant
- aura.m00_site
- aura.m00_service_line
- aura.m00_care_pod
- aura.m00_feature_flag
- aura.m00_configuration_profile
- aura.m00_policy_version
- aura.m00_role_bundle
- aura.m01_user
- aura.m01_role
- aura.m01_permission
- aura.m01_attribute_policy
- aura.m01_consent_artifact
- aura.m01_caregiver_access
- aura.m01_break_glass_event
- aura.m01_audit_log
- aura.m02_rtls_tag
- aura.m02_rtls_anchor
- aura.m02_location_ping
- aura.m02_semantic_location
- aura.m02_room_state
- aura.m02_asset_state
- aura.m02_dwell_interval
- aura.m02_flow_signal
- aura.m03_visit_graph
- aura.m03_readiness_score
- aura.m03_readiness_domain
- aura.m03_blocking_issue
- aura.m03_source_link
- aura.m03_confidence_score
- aura.m03_decision_needed
- aura.m04_workflow_definition
- aura.m04_workflow_run
- aura.m04_task
- aura.m04_queue
- aura.m04_sla_policy
- aura.m04_escalation_rule
- aura.m04_task_assignment
- aura.m04_task_outcome
- aura.m05_panel_patient
- aura.m05_risk_tier
- aura.m05_outreach_campaign
- aura.m05_outreach_attempt
- aura.m05_recall_reason
- aura.m05_barrier
- aura.m05_campaign_outcome
- aura.m06_schedule_template
- aura.m06_appointment_request
- aura.m06_visit_type_decision
- aura.m06_slot
- aura.m06_capacity_block
- aura.m06_continuity_rule
- aura.m06_schedule_risk
- aura.m07_pre_visit_plan
- aura.m07_chart_scrub
- aura.m07_huddle_item
- aura.m07_readiness_lock
- aura.m07_handoff_packet
- aura.m07_visit_prep_task
- aura.m07_pre_visit_defect
- aura.m08_registration_packet
- aura.m08_identity_verification
- aura.m08_demographic_update
- aura.m08_consent_status
- aura.m08_check_in_event
- aura.m08_front_desk_exception
- aura.m09_external_record_request
- aura.m09_document_reference_index
- aura.m09_adt_event
- aura.m09_diagnostic_result
- aura.m09_missing_record_task
- aura.m09_source_summary
- aura.m10_medication_profile
- aura.m10_medication_source
- aura.m10_med_discrepancy
- aura.m10_fill_history
- aura.m10_adherence_signal
- aura.m10_formulary_check
- aura.m10_pharmacy_task
- aura.m11_eligibility_check
- aura.m11_benefit_snapshot
- aura.m11_estimate
- aura.m11_good_faith_estimate
- aura.m11_payment_intent
- aura.m11_financial_assistance_screen
- aura.m11_rcm_exception
- aura.m12_payer_rule
- aura.m12_authorization_request
- aura.m12_referral_request
- aura.m12_medical_necessity_check
- aura.m12_payer_decision
- aura.m12_appeal
- aura.m12_denial_root_cause
- aura.m13_measure
- aura.m13_measure_version
- aura.m13_care_gap
- aura.m13_gap_classification
- aura.m13_quality_action
- aura.m13_exclusion_evidence
- aura.m13_outcome_metric
- aura.m14_infection_screen
- aura.m14_precaution_level
- aura.m14_room_clean_state
- aura.m14_cleaning_task
- aura.m14_ppe_requirement
- aura.m14_equipment_clean_state
- aura.m14_exposure_window
- aura.m15_care_program_candidate
- aura.m15_care_program_enrollment
- aura.m15_consent_record
- aura.m15_care_plan
- aura.m15_care_management_activity
- aura.m15_monthly_service_period
- aura.m15_duplicate_billing_risk
- aura.m16_rooming_session
- aura.m16_vital_set
- aura.m16_screening_result
- aura.m16_standing_order_action
- aura.m16_telehealth_pre_rooming
- aura.m16_np_handoff
- aura.m17_np_decision_view
- aura.m17_encounter_support_prompt
- aura.m17_supervision_policy
- aura.m17_chart_review_case
- aura.m17_medical_director_review
- aura.m17_decision_trace
- aura.m18_engagement_preference
- aura.m18_message_thread
- aura.m18_form_session
- aura.m18_patient_instruction
- aura.m18_wait_update
- aura.m18_digital_access_barrier
- aura.m19_flow_snapshot
- aura.m19_delay_prediction
- aura.m19_optimization_recommendation
- aura.m19_intervention
- aura.m19_staff_load
- aura.m19_capacity_simulation
- aura.m20_room
- aura.m20_room_capability
- aura.m20_asset
- aura.m20_asset_assignment
- aura.m20_supply_item
- aura.m20_inventory_level
- aura.m20_maintenance_task
- aura.m20_equipment_use_event
- aura.m21_charge_candidate
- aura.m21_claim_readiness_score
- aura.m21_documentation_hold
- aura.m21_modifier_prompt
- aura.m21_coding_review
- aura.m21_denial_case
- aura.m21_denial_fix
- aura.m22_metric_definition
- aura.m22_metric_value
- aura.m22_dashboard
- aura.m22_cohort
- aura.m22_benchmark
- aura.m22_equity_stratifier
- aura.m22_insight
- aura.m23_ai_agent
- aura.m23_prompt_template
- aura.m23_rag_corpus
- aura.m23_tool_call
- aura.m23_ai_output
- aura.m23_human_review
- aura.m23_model_evaluation
- aura.m23_ai_audit_log
- aura.m24_model_card
- aura.m24_ai_risk_assessment
- aura.m24_governance_review
- aura.m24_compliance_evidence_pack
- aura.m24_regulatory_boundary
- aura.m24_safety_incident
- aura.m25_integration_connection
- aura.m25_adapter
- aura.m25_mapping_profile
- aura.m25_sync_job
- aura.m25_webhook_subscription
- aura.m25_dead_letter_event
- aura.m25_integration_error
- aura.m26_canonical_entity
- aura.m26_graph_node
- aura.m26_graph_edge
- aura.m26_event_envelope
- aura.m26_data_lineage_record
- aura.m26_retention_policy
- aura.m26_search_index_record
- aura.m27_telehealth_session
- aura.m27_virtual_rooming_checklist
- aura.m27_remote_device
- aura.m27_device_reading
- aura.m27_remote_alert
- aura.m27_hybrid_visit_conversion
- aura.m28_rule_set
- aura.m28_rule
- aura.m28_rule_condition
- aura.m28_rule_action
- aura.m28_rule_simulation
- aura.m28_rule_decision_trace
- aura.m28_approval_record
- aura.m29_defect
- aura.m29_root_cause
- aura.m29_improvement_action
- aura.m29_training_module
- aura.m29_playbook
- aura.m29_reliability_metric
- aura.m29_review_meeting
- aura.m30_service_playbook
- aura.m30_service_checklist
- aura.m30_service_state
- aura.m30_playbook_version
- aura.m30_service_opportunity
- aura.m30_service_defect
- aura.m30_playbook_test_fixture
- aura.m31_specialty_pack
- aura.m31_specialty_workflow
- aura.m31_specialty_rule_bundle
- aura.m31_specialty_fixture
- aura.m31_specialty_pack_version
- aura.m31_specialty_configuration
- aura.m31_specialty_deployment
- aura.m32_supervision_relationship
- aura.m32_chart_review_queue
- aura.m32_chart_review
- aura.m32_credential_record
- aura.m32_collaboration_agreement
- aura.m32_medical_director_review
- aura.m32_scope_policy
- aura.m33_value_based_contract
- aura.m33_attribution_record
- aura.m33_payer_gap_file
- aura.m33_contract_measure
- aura.m33_risk_evidence
- aura.m33_performance_snapshot
- aura.m33_payer_export
- aura.m34_developer_sandbox
- aura.m34_fixture_patient
- aura.m34_schema_registry_entry
- aura.m34_contract_artifact
- aura.m34_sdk_build
- aura.m34_event_replay_job
- aura.m34_codex_task_run
- aura.m35_security_incident
- aura.m35_downtime_event
- aura.m35_backup_job
- aura.m35_restore_test
- aura.m35_vulnerability_finding
- aura.m35_secret_rotation
- aura.m35_audit_export

## Events

- {"event_type":"tenant.created","module_code":"M00","schema_version":"1.1.0","envelope_required":["event_id","event_type"
- {"event_type":"site.profile.published","module_code":"M00","schema_version":"1.1.0","envelope_required":["event_id","eve
- {"event_type":"feature.flag.changed","module_code":"M00","schema_version":"1.1.0","envelope_required":["event_id","event
- {"event_type":"role.bundle.updated","module_code":"M00","schema_version":"1.1.0","envelope_required":["event_id","event_
- {"event_type":"policy.version.approved","module_code":"M00","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"user.authenticated","module_code":"M01","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"access.denied","module_code":"M01","schema_version":"1.1.0","envelope_required":["event_id","event_type",
- {"event_type":"consent.updated","module_code":"M01","schema_version":"1.1.0","envelope_required":["event_id","event_type
- {"event_type":"breakglass.opened","module_code":"M01","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"audit.event.logged","module_code":"M01","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"rtls.ping.received","module_code":"M02","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"location.semantic.updated","module_code":"M02","schema_version":"1.1.0","envelope_required":["event_id","
- {"event_type":"room.state.changed","module_code":"M02","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"asset.located","module_code":"M02","schema_version":"1.1.0","envelope_required":["event_id","event_type",
- {"event_type":"dwell.threshold.exceeded","module_code":"M02","schema_version":"1.1.0","envelope_required":["event_id","e
- {"event_type":"visit.graph.created","module_code":"M03","schema_version":"1.1.0","envelope_required":["event_id","event_
- {"event_type":"readiness.score.updated","module_code":"M03","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"blocking.issue.created","module_code":"M03","schema_version":"1.1.0","envelope_required":["event_id","eve
- {"event_type":"source.link.added","module_code":"M03","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"readiness.locked","module_code":"M03","schema_version":"1.1.0","envelope_required":["event_id","event_typ
- {"event_type":"workflow.started","module_code":"M04","schema_version":"1.1.0","envelope_required":["event_id","event_typ
- {"event_type":"task.created","module_code":"M04","schema_version":"1.1.0","envelope_required":["event_id","event_type","
- {"event_type":"task.assigned","module_code":"M04","schema_version":"1.1.0","envelope_required":["event_id","event_type",
- {"event_type":"task.escalated","module_code":"M04","schema_version":"1.1.0","envelope_required":["event_id","event_type"
- {"event_type":"task.completed","module_code":"M04","schema_version":"1.1.0","envelope_required":["event_id","event_type"
- {"event_type":"sla.breached","module_code":"M04","schema_version":"1.1.0","envelope_required":["event_id","event_type","
- {"event_type":"panel.refreshed","module_code":"M05","schema_version":"1.1.0","envelope_required":["event_id","event_type
- {"event_type":"outreach.candidate.created","module_code":"M05","schema_version":"1.1.0","envelope_required":["event_id",
- {"event_type":"campaign.launched","module_code":"M05","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"outreach.completed","module_code":"M05","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"patient.scheduled","module_code":"M05","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"appointment.requested","module_code":"M06","schema_version":"1.1.0","envelope_required":["event_id","even
- {"event_type":"visit.type.classified","module_code":"M06","schema_version":"1.1.0","envelope_required":["event_id","even
- {"event_type":"slot.reserved","module_code":"M06","schema_version":"1.1.0","envelope_required":["event_id","event_type",
- {"event_type":"schedule.risk.scored","module_code":"M06","schema_version":"1.1.0","envelope_required":["event_id","event
- {"event_type":"appointment.booked","module_code":"M06","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"previsit.plan.created","module_code":"M07","schema_version":"1.1.0","envelope_required":["event_id","even
- {"event_type":"chart.scrub.started","module_code":"M07","schema_version":"1.1.0","envelope_required":["event_id","event_
- {"event_type":"readiness.locked","module_code":"M07","schema_version":"1.1.0","envelope_required":["event_id","event_typ
- {"event_type":"huddle.item.created","module_code":"M07","schema_version":"1.1.0","envelope_required":["event_id","event_
- {"event_type":"handoff.ready","module_code":"M07","schema_version":"1.1.0","envelope_required":["event_id","event_type",
- {"event_type":"previsit.defect.logged","module_code":"M07","schema_version":"1.1.0","envelope_required":["event_id","eve
- {"event_type":"patient.arrived","module_code":"M08","schema_version":"1.1.0","envelope_required":["event_id","event_type
- {"event_type":"identity.verified","module_code":"M08","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"forms.completed","module_code":"M08","schema_version":"1.1.0","envelope_required":["event_id","event_type
- {"event_type":"frontdesk.exception.created","module_code":"M08","schema_version":"1.1.0","envelope_required":["event_id"
- {"event_type":"checkin.completed","module_code":"M08","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"adt.received","module_code":"M09","schema_version":"1.1.0","envelope_required":["event_id","event_type","
- {"event_type":"external.record.requested","module_code":"M09","schema_version":"1.1.0","envelope_required":["event_id","
- {"event_type":"record.received","module_code":"M09","schema_version":"1.1.0","envelope_required":["event_id","event_type
- {"event_type":"urgent.result.flagged","module_code":"M09","schema_version":"1.1.0","envelope_required":["event_id","even
- {"event_type":"source.summary.verified","module_code":"M09","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"med.profile.updated","module_code":"M10","schema_version":"1.1.0","envelope_required":["event_id","event_
- {"event_type":"med.discrepancy.created","module_code":"M10","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"adherence.risk.detected","module_code":"M10","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"formulary.barrier.detected","module_code":"M10","schema_version":"1.1.0","envelope_required":["event_id",
- {"event_type":"med.risk.escalated","module_code":"M10","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"eligibility.checked","module_code":"M11","schema_version":"1.1.0","envelope_required":["event_id","event_
- {"event_type":"estimate.generated","module_code":"M11","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"gfe.delivered","module_code":"M11","schema_version":"1.1.0","envelope_required":["event_id","event_type",
- {"event_type":"payment.collected","module_code":"M11","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"financial.exception.created","module_code":"M11","schema_version":"1.1.0","envelope_required":["event_id"
- {"event_type":"auth.required.detected","module_code":"M12","schema_version":"1.1.0","envelope_required":["event_id","eve
- {"event_type":"auth.submitted","module_code":"M12","schema_version":"1.1.0","envelope_required":["event_id","event_type"
- {"event_type":"auth.decision.received","module_code":"M12","schema_version":"1.1.0","envelope_required":["event_id","eve
- {"event_type":"medicalnecessity.risk.flagged","module_code":"M12","schema_version":"1.1.0","envelope_required":["event_i
- {"event_type":"denial.rule.updated","module_code":"M12","schema_version":"1.1.0","envelope_required":["event_id","event_
- {"event_type":"caregap.detected","module_code":"M13","schema_version":"1.1.0","envelope_required":["event_id","event_typ
- {"event_type":"quality.action.created","module_code":"M13","schema_version":"1.1.0","envelope_required":["event_id","eve
- {"event_type":"caregap.closed","module_code":"M13","schema_version":"1.1.0","envelope_required":["event_id","event_type"
- {"event_type":"measure.version.updated","module_code":"M13","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"outcome.metric.refreshed","module_code":"M13","schema_version":"1.1.0","envelope_required":["event_id","e
- {"event_type":"infection.screen.completed","module_code":"M14","schema_version":"1.1.0","envelope_required":["event_id",
- {"event_type":"direct.rooming.required","module_code":"M14","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"cleaning.task.created","module_code":"M14","schema_version":"1.1.0","envelope_required":["event_id","even
- {"event_type":"room.clean.verified","module_code":"M14","schema_version":"1.1.0","envelope_required":["event_id","event_
- {"event_type":"exposure.window.created","module_code":"M14","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"careprogram.candidate.created","module_code":"M15","schema_version":"1.1.0","envelope_required":["event_i
- {"event_type":"careprogram.consent.obtained","module_code":"M15","schema_version":"1.1.0","envelope_required":["event_id
- {"event_type":"careplan.approved","module_code":"M15","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"monthly.period.opened","module_code":"M15","schema_version":"1.1.0","envelope_required":["event_id","even
- {"event_type":"careprogram.billing.ready","module_code":"M15","schema_version":"1.1.0","envelope_required":["event_id","
- {"event_type":"rooming.started","module_code":"M16","schema_version":"1.1.0","envelope_required":["event_id","event_type
- {"event_type":"vitals.recorded","module_code":"M16","schema_version":"1.1.0","envelope_required":["event_id","event_type
- {"event_type":"screening.positive","module_code":"M16","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"standingorder.completed","module_code":"M16","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"handoff.submitted","module_code":"M16","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"np.cockpit.opened","module_code":"M17","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"decision.prompt.acknowledged","module_code":"M17","schema_version":"1.1.0","envelope_required":["event_id
- {"event_type":"chartreview.required","module_code":"M17","schema_version":"1.1.0","envelope_required":["event_id","event
- {"event_type":"chartreview.completed","module_code":"M17","schema_version":"1.1.0","envelope_required":["event_id","even
- {"event_type":"encounter.support.completed","module_code":"M17","schema_version":"1.1.0","envelope_required":["event_id"
- {"event_type":"message.sent","module_code":"M18","schema_version":"1.1.0","envelope_required":["event_id","event_type","
- {"event_type":"form.completed","module_code":"M18","schema_version":"1.1.0","envelope_required":["event_id","event_type"
- {"event_type":"patient.reply.received","module_code":"M18","schema_version":"1.1.0","envelope_required":["event_id","eve
- {"event_type":"wait.update.sent","module_code":"M18","schema_version":"1.1.0","envelope_required":["event_id","event_typ
- {"event_type":"digital.barrier.logged","module_code":"M18","schema_version":"1.1.0","envelope_required":["event_id","eve
- {"event_type":"flow.snapshot.updated","module_code":"M19","schema_version":"1.1.0","envelope_required":["event_id","even
- {"event_type":"delay.predicted","module_code":"M19","schema_version":"1.1.0","envelope_required":["event_id","event_type
- {"event_type":"optimization.recommended","module_code":"M19","schema_version":"1.1.0","envelope_required":["event_id","e
- {"event_type":"intervention.approved","module_code":"M19","schema_version":"1.1.0","envelope_required":["event_id","even
- {"event_type":"flow.recovered","module_code":"M19","schema_version":"1.1.0","envelope_required":["event_id","event_type"
- {"event_type":"asset.assigned","module_code":"M20","schema_version":"1.1.0","envelope_required":["event_id","event_type"
- {"event_type":"supply.low","module_code":"M20","schema_version":"1.1.0","envelope_required":["event_id","event_type","sc
- {"event_type":"equipment.used","module_code":"M20","schema_version":"1.1.0","envelope_required":["event_id","event_type"
- {"event_type":"maintenance.required","module_code":"M20","schema_version":"1.1.0","envelope_required":["event_id","event
- {"event_type":"room.capability.updated","module_code":"M20","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"charge.candidate.created","module_code":"M21","schema_version":"1.1.0","envelope_required":["event_id","e
- {"event_type":"claim.readiness.scored","module_code":"M21","schema_version":"1.1.0","envelope_required":["event_id","eve
- {"event_type":"documentation.hold.created","module_code":"M21","schema_version":"1.1.0","envelope_required":["event_id",
- {"event_type":"coding.review.completed","module_code":"M21","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"denial.rootcause.logged","module_code":"M21","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"metric.refreshed","module_code":"M22","schema_version":"1.1.0","envelope_required":["event_id","event_typ
- {"event_type":"insight.generated","module_code":"M22","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"dashboard.viewed","module_code":"M22","schema_version":"1.1.0","envelope_required":["event_id","event_typ
- {"event_type":"control.limit.breached","module_code":"M22","schema_version":"1.1.0","envelope_required":["event_id","eve
- {"event_type":"improvement.workflow.started","module_code":"M22","schema_version":"1.1.0","envelope_required":["event_id
- {"event_type":"ai.task.requested","module_code":"M23","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"ai.output.generated","module_code":"M23","schema_version":"1.1.0","envelope_required":["event_id","event_
- {"event_type":"ai.review.required","module_code":"M23","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"ai.output.approved","module_code":"M23","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"model.evaluation.failed","module_code":"M23","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"model.registered","module_code":"M24","schema_version":"1.1.0","envelope_required":["event_id","event_typ
- {"event_type":"ai.risk.assessed","module_code":"M24","schema_version":"1.1.0","envelope_required":["event_id","event_typ
- {"event_type":"governance.review.completed","module_code":"M24","schema_version":"1.1.0","envelope_required":["event_id"
- {"event_type":"evidence.pack.generated","module_code":"M24","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"ai.incident.logged","module_code":"M24","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"integration.connected","module_code":"M25","schema_version":"1.1.0","envelope_required":["event_id","even
- {"event_type":"sync.started","module_code":"M25","schema_version":"1.1.0","envelope_required":["event_id","event_type","
- {"event_type":"sync.completed","module_code":"M25","schema_version":"1.1.0","envelope_required":["event_id","event_type"
- {"event_type":"integration.error","module_code":"M25","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"deadletter.replayed","module_code":"M25","schema_version":"1.1.0","envelope_required":["event_id","event_
- {"event_type":"data.lineage.recorded","module_code":"M26","schema_version":"1.1.0","envelope_required":["event_id","even
- {"event_type":"index.updated","module_code":"M26","schema_version":"1.1.0","envelope_required":["event_id","event_type",
- {"event_type":"retention.policy.applied","module_code":"M26","schema_version":"1.1.0","envelope_required":["event_id","e
- {"event_type":"graph.edge.created","module_code":"M26","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"warehouse.load.completed","module_code":"M26","schema_version":"1.1.0","envelope_required":["event_id","e
- {"event_type":"telehealth.precheck.completed","module_code":"M27","schema_version":"1.1.0","envelope_required":["event_i
- {"event_type":"device.reading.received","module_code":"M27","schema_version":"1.1.0","envelope_required":["event_id","ev
- {"event_type":"remote.alert.created","module_code":"M27","schema_version":"1.1.0","envelope_required":["event_id","event
- {"event_type":"device.enrolled","module_code":"M27","schema_version":"1.1.0","envelope_required":["event_id","event_type
- {"event_type":"visit.modality.changed","module_code":"M27","schema_version":"1.1.0","envelope_required":["event_id","eve
- {"event_type":"rule.drafted","module_code":"M28","schema_version":"1.1.0","envelope_required":["event_id","event_type","
- {"event_type":"rule.simulated","module_code":"M28","schema_version":"1.1.0","envelope_required":["event_id","event_type"
- {"event_type":"rule.approved","module_code":"M28","schema_version":"1.1.0","envelope_required":["event_id","event_type",
- {"event_type":"rule.published","module_code":"M28","schema_version":"1.1.0","envelope_required":["event_id","event_type"
- {"event_type":"rule.rollback","module_code":"M28","schema_version":"1.1.0","envelope_required":["event_id","event_type",
- {"event_type":"defect.logged","module_code":"M29","schema_version":"1.1.0","envelope_required":["event_id","event_type",
- {"event_type":"rootcause.assigned","module_code":"M29","schema_version":"1.1.0","envelope_required":["event_id","event_t
- {"event_type":"improvement.action.created","module_code":"M29","schema_version":"1.1.0","envelope_required":["event_id",
- {"event_type":"training.assigned","module_code":"M29","schema_version":"1.1.0","envelope_required":["event_id","event_ty
- {"event_type":"playbook.published","module_code":"M29","schema_version":"1.1.0","envelope_required":["event_id","event_t

## AI Agents

- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 

## Components

- AppShell: AppShell
- ContextHeader: ContextHeader
- CommandPalette: CommandPalette
- ReadinessScoreBadge: ReadinessScoreBadge
- WorkQueueBoard: WorkQueueBoard
- DetailDrawer: DetailDrawer
- ApprovalPanel: ApprovalPanel
- CopilotSidecar: CopilotSidecar
- SourceProvenanceChip: SourceProvenanceChip
- StopLogicBanner: StopLogicBanner
- PatientMessageComposer: PatientMessageComposer
- Timeline: Timeline
- SpatialMap: SpatialMap
- MetricTile: MetricTile

## Backlog items

- Implement Platform Shell, Tenant Administration, and Configuration Studio requirements 1-4: Implement Platform Shell, Tenant Administration, and Configuration Studio requirements 1-4
- Implement Platform Shell, Tenant Administration, and Configuration Studio requirements 5-8: Implement Platform Shell, Tenant Administration, and Configuration Studio requirements 5-8
- Implement Platform Shell, Tenant Administration, and Configuration Studio requirements 9-12: Implement Platform Shell, Tenant Administration, and Configuration Studio requirements 9-12
- Implement Platform Shell, Tenant Administration, and Configuration Studio requirements 13-16: Implement Platform Shell, Tenant Administration, and Configuration Studio requirements 13-16
- Implement Platform Shell, Tenant Administration, and Configuration Studio requirements 17-17: Implement Platform Shell, Tenant Administration, and Configuration Studio requirements 17-17
- Implement Identity, Entra Access, RBAC/ABAC, Consent, and Privacy Enforcement requirements 1-4: Implement Identity, Entra Access, RBAC/ABAC, Consent, and Privacy Enforcement requirements 1-4
- Implement Identity, Entra Access, RBAC/ABAC, Consent, and Privacy Enforcement requirements 5-8: Implement Identity, Entra Access, RBAC/ABAC, Consent, and Privacy Enforcement requirements 5-8
- Implement Identity, Entra Access, RBAC/ABAC, Consent, and Privacy Enforcement requirements 9-12: Implement Identity, Entra Access, RBAC/ABAC, Consent, and Privacy Enforcement requirements 9-12
- Implement Identity, Entra Access, RBAC/ABAC, Consent, and Privacy Enforcement requirements 13-16: Implement Identity, Entra Access, RBAC/ABAC, Consent, and Privacy Enforcement requirements 13-16
- Implement Identity, Entra Access, RBAC/ABAC, Consent, and Privacy Enforcement requirements 17-17: Implement Identity, Entra Access, RBAC/ABAC, Consent, and Privacy Enforcement requirements 17-17
- Implement Clinic Digital Twin and RTLS Fusion Engine requirements 1-4: Implement Clinic Digital Twin and RTLS Fusion Engine requirements 1-4
- Implement Clinic Digital Twin and RTLS Fusion Engine requirements 5-8: Implement Clinic Digital Twin and RTLS Fusion Engine requirements 5-8
- Implement Clinic Digital Twin and RTLS Fusion Engine requirements 9-12: Implement Clinic Digital Twin and RTLS Fusion Engine requirements 9-12
- Implement Clinic Digital Twin and RTLS Fusion Engine requirements 13-16: Implement Clinic Digital Twin and RTLS Fusion Engine requirements 13-16
- Implement Clinic Digital Twin and RTLS Fusion Engine requirements 17-17: Implement Clinic Digital Twin and RTLS Fusion Engine requirements 17-17
- Implement Visit Readiness Graph and Shared Encounter State requirements 1-4: Implement Visit Readiness Graph and Shared Encounter State requirements 1-4
- Implement Visit Readiness Graph and Shared Encounter State requirements 5-8: Implement Visit Readiness Graph and Shared Encounter State requirements 5-8
- Implement Visit Readiness Graph and Shared Encounter State requirements 9-12: Implement Visit Readiness Graph and Shared Encounter State requirements 9-12
- Implement Visit Readiness Graph and Shared Encounter State requirements 13-16: Implement Visit Readiness Graph and Shared Encounter State requirements 13-16
- Implement Visit Readiness Graph and Shared Encounter State requirements 17-17: Implement Visit Readiness Graph and Shared Encounter State requirements 17-17
- Implement Event Fabric, Workflow Engine, Task Orchestration, and Work Queues requirements 1-4: Implement Event Fabric, Workflow Engine, Task Orchestration, and Work Queues requirements 1-4
- Implement Event Fabric, Workflow Engine, Task Orchestration, and Work Queues requirements 5-8: Implement Event Fabric, Workflow Engine, Task Orchestration, and Work Queues requirements 5-8
- Implement Event Fabric, Workflow Engine, Task Orchestration, and Work Queues requirements 9-12: Implement Event Fabric, Workflow Engine, Task Orchestration, and Work Queues requirements 9-12
- Implement Event Fabric, Workflow Engine, Task Orchestration, and Work Queues requirements 13-16: Implement Event Fabric, Workflow Engine, Task Orchestration, and Work Queues requirements 13-16
- Implement Event Fabric, Workflow Engine, Task Orchestration, and Work Queues requirements 17-17: Implement Event Fabric, Workflow Engine, Task Orchestration, and Work Queues requirements 17-17
- Implement Panel Intelligence and Proactive Outreach Engine requirements 1-4: Implement Panel Intelligence and Proactive Outreach Engine requirements 1-4
- Implement Panel Intelligence and Proactive Outreach Engine requirements 5-8: Implement Panel Intelligence and Proactive Outreach Engine requirements 5-8
- Implement Panel Intelligence and Proactive Outreach Engine requirements 9-12: Implement Panel Intelligence and Proactive Outreach Engine requirements 9-12
- Implement Panel Intelligence and Proactive Outreach Engine requirements 13-16: Implement Panel Intelligence and Proactive Outreach Engine requirements 13-16
- Implement Panel Intelligence and Proactive Outreach Engine requirements 17-17: Implement Panel Intelligence and Proactive Outreach Engine requirements 17-17
- Implement Scheduling, Access, Visit-Type Optimization, and Capacity Design requirements 1-4: Implement Scheduling, Access, Visit-Type Optimization, and Capacity Design requirements 1-4
- Implement Scheduling, Access, Visit-Type Optimization, and Capacity Design requirements 5-8: Implement Scheduling, Access, Visit-Type Optimization, and Capacity Design requirements 5-8
- Implement Scheduling, Access, Visit-Type Optimization, and Capacity Design requirements 9-12: Implement Scheduling, Access, Visit-Type Optimization, and Capacity Design requirements 9-12
- Implement Scheduling, Access, Visit-Type Optimization, and Capacity Design requirements 13-16: Implement Scheduling, Access, Visit-Type Optimization, and Capacity Design requirements 13-16
- Implement Scheduling, Access, Visit-Type Optimization, and Capacity Design requirements 17-17: Implement Scheduling, Access, Visit-Type Optimization, and Capacity Design requirements 17-17
- Implement Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine requirements 1-4: Implement Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine requirements 1-4
- Implement Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine requirements 5-8: Implement Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine requirements 5-8
- Implement Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine requirements 9-12: Implement Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine requirements 9-12
- Implement Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine requirements 13-16: Implement Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine requirements 13-16
- Implement Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine requirements 17-17: Implement Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine requirements 17-17
- Implement Registration, Patient Identity, Consent, and Front Desk Readiness requirements 1-4: Implement Registration, Patient Identity, Consent, and Front Desk Readiness requirements 1-4
- Implement Registration, Patient Identity, Consent, and Front Desk Readiness requirements 5-8: Implement Registration, Patient Identity, Consent, and Front Desk Readiness requirements 5-8
- Implement Registration, Patient Identity, Consent, and Front Desk Readiness requirements 9-12: Implement Registration, Patient Identity, Consent, and Front Desk Readiness requirements 9-12
- Implement Registration, Patient Identity, Consent, and Front Desk Readiness requirements 13-16: Implement Registration, Patient Identity, Consent, and Front Desk Readiness requirements 13-16
- Implement Registration, Patient Identity, Consent, and Front Desk Readiness requirements 17-17: Implement Registration, Patient Identity, Consent, and Front Desk Readiness requirements 17-17
- Implement Records, HIE, ADT, Diagnostics, and External Data Retrieval requirements 1-4: Implement Records, HIE, ADT, Diagnostics, and External Data Retrieval requirements 1-4
- Implement Records, HIE, ADT, Diagnostics, and External Data Retrieval requirements 5-8: Implement Records, HIE, ADT, Diagnostics, and External Data Retrieval requirements 5-8
- Implement Records, HIE, ADT, Diagnostics, and External Data Retrieval requirements 9-12: Implement Records, HIE, ADT, Diagnostics, and External Data Retrieval requirements 9-12
- Implement Records, HIE, ADT, Diagnostics, and External Data Retrieval requirements 13-16: Implement Records, HIE, ADT, Diagnostics, and External Data Retrieval requirements 13-16
- Implement Records, HIE, ADT, Diagnostics, and External Data Retrieval requirements 17-17: Implement Records, HIE, ADT, Diagnostics, and External Data Retrieval requirements 17-17
- Implement Medication Sentinel and Pharmacy Intelligence requirements 1-4: Implement Medication Sentinel and Pharmacy Intelligence requirements 1-4
- Implement Medication Sentinel and Pharmacy Intelligence requirements 5-8: Implement Medication Sentinel and Pharmacy Intelligence requirements 5-8
- Implement Medication Sentinel and Pharmacy Intelligence requirements 9-12: Implement Medication Sentinel and Pharmacy Intelligence requirements 9-12
- Implement Medication Sentinel and Pharmacy Intelligence requirements 13-16: Implement Medication Sentinel and Pharmacy Intelligence requirements 13-16
- Implement Medication Sentinel and Pharmacy Intelligence requirements 17-17: Implement Medication Sentinel and Pharmacy Intelligence requirements 17-17
- Implement RevCycle-at-Service: Eligibility, Estimates, Payments, Notices, and Financial Experience requirements 1-4: Implement RevCycle-at-Service: Eligibility, Estimates, Payments, Notices, and Financial Experience requirements 1-4
- Implement RevCycle-at-Service: Eligibility, Estimates, Payments, Notices, and Financial Experience requirements 5-8: Implement RevCycle-at-Service: Eligibility, Estimates, Payments, Notices, and Financial Experience requirements 5-8
- Implement RevCycle-at-Service: Eligibility, Estimates, Payments, Notices, and Financial Experience requirements 9-12: Implement RevCycle-at-Service: Eligibility, Estimates, Payments, Notices, and Financial Experience requirements 9-12
- Implement RevCycle-at-Service: Eligibility, Estimates, Payments, Notices, and Financial Experience requirements 13-16: Implement RevCycle-at-Service: Eligibility, Estimates, Payments, Notices, and Financial Experience requirements 13-16
- Implement RevCycle-at-Service: Eligibility, Estimates, Payments, Notices, and Financial Experience requirements 17-17: Implement RevCycle-at-Service: Eligibility, Estimates, Payments, Notices, and Financial Experience requirements 17-17
- Implement Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention requirements 1-4: Implement Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention requirements 1-4
- Implement Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention requirements 5-8: Implement Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention requirements 5-8
- Implement Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention requirements 9-12: Implement Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention requirements 9-12
- Implement Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention requirements 13-16: Implement Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention requirements 13-16
- Implement Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention requirements 17-17: Implement Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention requirements 17-17
- Implement QualityGuard: Measures, Care Gaps, Outcomes, and Structured Reporting requirements 1-4: Implement QualityGuard: Measures, Care Gaps, Outcomes, and Structured Reporting requirements 1-4
- Implement QualityGuard: Measures, Care Gaps, Outcomes, and Structured Reporting requirements 5-8: Implement QualityGuard: Measures, Care Gaps, Outcomes, and Structured Reporting requirements 5-8
- Implement QualityGuard: Measures, Care Gaps, Outcomes, and Structured Reporting requirements 9-12: Implement QualityGuard: Measures, Care Gaps, Outcomes, and Structured Reporting requirements 9-12
- Implement QualityGuard: Measures, Care Gaps, Outcomes, and Structured Reporting requirements 13-16: Implement QualityGuard: Measures, Care Gaps, Outcomes, and Structured Reporting requirements 13-16
- Implement QualityGuard: Measures, Care Gaps, Outcomes, and Structured Reporting requirements 17-17: Implement QualityGuard: Measures, Care Gaps, Outcomes, and Structured Reporting requirements 17-17
- Implement InfectionShield: Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools requirements 1-4: Implement InfectionShield: Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools requirements 1-4
- Implement InfectionShield: Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools requirements 5-8: Implement InfectionShield: Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools requirements 5-8
- Implement InfectionShield: Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools requirements 9-12: Implement InfectionShield: Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools requirements 9-12
- Implement InfectionShield: Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools requirements 13-16: Implement InfectionShield: Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools requirements 13-16
- Implement InfectionShield: Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools requirements 17-17: Implement InfectionShield: Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools requirements 17-17
- Implement CareOps: TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN requirements 1-4: Implement CareOps: TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN requirements 1-4
- Implement CareOps: TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN requirements 5-8: Implement CareOps: TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN requirements 5-8
- Implement CareOps: TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN requirements 9-12: Implement CareOps: TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN requirements 9-12
- Implement CareOps: TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN requirements 13-16: Implement CareOps: TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN requirements 13-16
- Implement CareOps: TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN requirements 17-17: Implement CareOps: TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN requirements 17-17
- Implement Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff requirements 1-4: Implement Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff requirements 1-4
- Implement Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff requirements 5-8: Implement Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff requirements 5-8
- Implement Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff requirements 9-12: Implement Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff requirements 9-12
- Implement Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff requirements 13-16: Implement Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff requirements 13-16
- Implement Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff requirements 17-17: Implement Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff requirements 17-17
- Implement NP Decision Cockpit, Encounter Support, and Supervising Physician Review requirements 1-4: Implement NP Decision Cockpit, Encounter Support, and Supervising Physician Review requirements 1-4
- Implement NP Decision Cockpit, Encounter Support, and Supervising Physician Review requirements 5-8: Implement NP Decision Cockpit, Encounter Support, and Supervising Physician Review requirements 5-8
- Implement NP Decision Cockpit, Encounter Support, and Supervising Physician Review requirements 9-12: Implement NP Decision Cockpit, Encounter Support, and Supervising Physician Review requirements 9-12
- Implement NP Decision Cockpit, Encounter Support, and Supervising Physician Review requirements 13-16: Implement NP Decision Cockpit, Encounter Support, and Supervising Physician Review requirements 13-16
- Implement NP Decision Cockpit, Encounter Support, and Supervising Physician Review requirements 17-17: Implement NP Decision Cockpit, Encounter Support, and Supervising Physician Review requirements 17-17
- Implement Patient Concierge and SMS/Web Engagement Platform requirements 1-4: Implement Patient Concierge and SMS/Web Engagement Platform requirements 1-4
- Implement Patient Concierge and SMS/Web Engagement Platform requirements 5-8: Implement Patient Concierge and SMS/Web Engagement Platform requirements 5-8
- Implement Patient Concierge and SMS/Web Engagement Platform requirements 9-12: Implement Patient Concierge and SMS/Web Engagement Platform requirements 9-12
- Implement Patient Concierge and SMS/Web Engagement Platform requirements 13-16: Implement Patient Concierge and SMS/Web Engagement Platform requirements 13-16
- Implement Patient Concierge and SMS/Web Engagement Platform requirements 17-17: Implement Patient Concierge and SMS/Web Engagement Platform requirements 17-17
- Implement Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer requirements 1-4: Implement Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer requirements 1-4
- Implement Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer requirements 5-8: Implement Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer requirements 5-8
- Implement Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer requirements 9-12: Implement Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer requirements 9-12
- Implement Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer requirements 13-16: Implement Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer requirements 13-16
- Implement Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer requirements 17-17: Implement Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer requirements 17-17
- Implement Rooms, Environmental Services, Equipment, Supplies, and Asset Command requirements 1-4: Implement Rooms, Environmental Services, Equipment, Supplies, and Asset Command requirements 1-4
- Implement Rooms, Environmental Services, Equipment, Supplies, and Asset Command requirements 5-8: Implement Rooms, Environmental Services, Equipment, Supplies, and Asset Command requirements 5-8
- Implement Rooms, Environmental Services, Equipment, Supplies, and Asset Command requirements 9-12: Implement Rooms, Environmental Services, Equipment, Supplies, and Asset Command requirements 9-12
- Implement Rooms, Environmental Services, Equipment, Supplies, and Asset Command requirements 13-16: Implement Rooms, Environmental Services, Equipment, Supplies, and Asset Command requirements 13-16
- Implement Rooms, Environmental Services, Equipment, Supplies, and Asset Command requirements 17-17: Implement Rooms, Environmental Services, Equipment, Supplies, and Asset Command requirements 17-17
- Implement Charge Integrity, Claim Readiness, Coding Support, and Denial Learning requirements 1-4: Implement Charge Integrity, Claim Readiness, Coding Support, and Denial Learning requirements 1-4
- Implement Charge Integrity, Claim Readiness, Coding Support, and Denial Learning requirements 5-8: Implement Charge Integrity, Claim Readiness, Coding Support, and Denial Learning requirements 5-8
- Implement Charge Integrity, Claim Readiness, Coding Support, and Denial Learning requirements 9-12: Implement Charge Integrity, Claim Readiness, Coding Support, and Denial Learning requirements 9-12
- Implement Charge Integrity, Claim Readiness, Coding Support, and Denial Learning requirements 13-16: Implement Charge Integrity, Claim Readiness, Coding Support, and Denial Learning requirements 13-16
- Implement Charge Integrity, Claim Readiness, Coding Support, and Denial Learning requirements 17-17: Implement Charge Integrity, Claim Readiness, Coding Support, and Denial Learning requirements 17-17
- Implement Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence requirements 1-4: Implement Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence requirements 1-4
- Implement Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence requirements 5-8: Implement Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence requirements 5-8
- Implement Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence requirements 9-12: Implement Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence requirements 9-12
- Implement Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence requirements 13-16: Implement Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence requirements 13-16
- Implement Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence requirements 17-17: Implement Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence requirements 17-17
- Implement AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation requirements 1-4: Implement AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation requirements 1-4
- Implement AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation requirements 5-8: Implement AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation requirements 5-8
- Implement AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation requirements 9-12: Implement AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation requirements 9-12
- Implement AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation requirements 13-16: Implement AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation requirements 13-16
- Implement AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation requirements 17-17: Implement AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation requirements 17-17
- Implement AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence requirements 1-4: Implement AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence requirements 1-4
- Implement AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence requirements 5-8: Implement AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence requirements 5-8
- Implement AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence requirements 9-12: Implement AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence requirements 9-12
- Implement AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence requirements 13-16: Implement AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence requirements 13-16
- Implement AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence requirements 17-17: Implement AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence requirements 17-17
- Implement Integration Hub: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries requirements 1-4: Implement Integration Hub: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries requirements 1-4
- Implement Integration Hub: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries requirements 5-8: Implement Integration Hub: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries requirements 5-8
- Implement Integration Hub: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries requirements 9-12: Implement Integration Hub: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries requirements 9-12
- Implement Integration Hub: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries requirements 13-16: Implement Integration Hub: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries requirements 13-16
- Implement Integration Hub: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries requirements 17-17: Implement Integration Hub: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries requirements 17-17
- Implement Data Platform, Knowledge Graph, Warehouse, Search, and Retention requirements 1-4: Implement Data Platform, Knowledge Graph, Warehouse, Search, and Retention requirements 1-4
- Implement Data Platform, Knowledge Graph, Warehouse, Search, and Retention requirements 5-8: Implement Data Platform, Knowledge Graph, Warehouse, Search, and Retention requirements 5-8
- Implement Data Platform, Knowledge Graph, Warehouse, Search, and Retention requirements 9-12: Implement Data Platform, Knowledge Graph, Warehouse, Search, and Retention requirements 9-12
- Implement Data Platform, Knowledge Graph, Warehouse, Search, and Retention requirements 13-16: Implement Data Platform, Knowledge Graph, Warehouse, Search, and Retention requirements 13-16
- Implement Data Platform, Knowledge Graph, Warehouse, Search, and Retention requirements 17-17: Implement Data Platform, Knowledge Graph, Warehouse, Search, and Retention requirements 17-17
- Implement Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface requirements 1-4: Implement Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface requirements 1-4
- Implement Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface requirements 5-8: Implement Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface requirements 5-8
- Implement Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface requirements 9-12: Implement Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface requirements 9-12
- Implement Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface requirements 13-16: Implement Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface requirements 13-16
- Implement Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface requirements 17-17: Implement Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface requirements 17-17
- Implement Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration requirements 1-4: Implement Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration requirements 1-4
- Implement Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration requirements 5-8: Implement Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration requirements 5-8
- Implement Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration requirements 9-12: Implement Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration requirements 9-12
- Implement Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration requirements 13-16: Implement Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration requirements 13-16
- Implement Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration requirements 17-17: Implement Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration requirements 17-17
- Implement Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop requirements 1-4: Implement Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop requirements 1-4
- Implement Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop requirements 5-8: Implement Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop requirements 5-8
- Implement Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop requirements 9-12: Implement Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop requirements 9-12
- Implement Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop requirements 13-16: Implement Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop requirements 13-16
- Implement Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop requirements 17-17: Implement Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop requirements 17-17
- Implement Primary Care Service Playbook Engine requirements 1-4: Implement Primary Care Service Playbook Engine requirements 1-4
- Implement Primary Care Service Playbook Engine requirements 5-8: Implement Primary Care Service Playbook Engine requirements 5-8
- Implement Primary Care Service Playbook Engine requirements 9-12: Implement Primary Care Service Playbook Engine requirements 9-12
- Implement Primary Care Service Playbook Engine requirements 13-16: Implement Primary Care Service Playbook Engine requirements 13-16
- Implement Primary Care Service Playbook Engine requirements 17-17: Implement Primary Care Service Playbook Engine requirements 17-17
- Implement Specialty Pack Framework and Enterprise Multispecialty Expansion requirements 1-4: Implement Specialty Pack Framework and Enterprise Multispecialty Expansion requirements 1-4
- Implement Specialty Pack Framework and Enterprise Multispecialty Expansion requirements 5-8: Implement Specialty Pack Framework and Enterprise Multispecialty Expansion requirements 5-8
- Implement Specialty Pack Framework and Enterprise Multispecialty Expansion requirements 9-12: Implement Specialty Pack Framework and Enterprise Multispecialty Expansion requirements 9-12
- Implement Specialty Pack Framework and Enterprise Multispecialty Expansion requirements 13-16: Implement Specialty Pack Framework and Enterprise Multispecialty Expansion requirements 13-16
- Implement Specialty Pack Framework and Enterprise Multispecialty Expansion requirements 17-17: Implement Specialty Pack Framework and Enterprise Multispecialty Expansion requirements 17-17
- Implement Supervision, Medical Director, Credentialing, and Chart Review Operations requirements 1-4: Implement Supervision, Medical Director, Credentialing, and Chart Review Operations requirements 1-4
- Implement Supervision, Medical Director, Credentialing, and Chart Review Operations requirements 5-8: Implement Supervision, Medical Director, Credentialing, and Chart Review Operations requirements 5-8
- Implement Supervision, Medical Director, Credentialing, and Chart Review Operations requirements 9-12: Implement Supervision, Medical Director, Credentialing, and Chart Review Operations requirements 9-12
- Implement Supervision, Medical Director, Credentialing, and Chart Review Operations requirements 13-16: Implement Supervision, Medical Director, Credentialing, and Chart Review Operations requirements 13-16
- Implement Supervision, Medical Director, Credentialing, and Chart Review Operations requirements 17-17: Implement Supervision, Medical Director, Credentialing, and Chart Review Operations requirements 17-17
- Implement Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio requirements 1-4: Implement Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio requirements 1-4
- Implement Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio requirements 5-8: Implement Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio requirements 5-8
- Implement Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio requirements 9-12: Implement Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio requirements 9-12
- Implement Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio requirements 13-16: Implement Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio requirements 13-16
- Implement Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio requirements 17-17: Implement Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio requirements 17-17
- Implement Developer Platform, SDK, Internal Tools, and Codex Build Harness requirements 1-4: Implement Developer Platform, SDK, Internal Tools, and Codex Build Harness requirements 1-4
- Implement Developer Platform, SDK, Internal Tools, and Codex Build Harness requirements 5-8: Implement Developer Platform, SDK, Internal Tools, and Codex Build Harness requirements 5-8
- Implement Developer Platform, SDK, Internal Tools, and Codex Build Harness requirements 9-12: Implement Developer Platform, SDK, Internal Tools, and Codex Build Harness requirements 9-12
- Implement Developer Platform, SDK, Internal Tools, and Codex Build Harness requirements 13-16: Implement Developer Platform, SDK, Internal Tools, and Codex Build Harness requirements 13-16
- Implement Developer Platform, SDK, Internal Tools, and Codex Build Harness requirements 17-17: Implement Developer Platform, SDK, Internal Tools, and Codex Build Harness requirements 17-17
- Implement Security Operations, Incident Response, Business Continuity, and Downtime Mode requirements 1-4: Implement Security Operations, Incident Response, Business Continuity, and Downtime Mode requirements 1-4
- Implement Security Operations, Incident Response, Business Continuity, and Downtime Mode requirements 5-8: Implement Security Operations, Incident Response, Business Continuity, and Downtime Mode requirements 5-8
- Implement Security Operations, Incident Response, Business Continuity, and Downtime Mode requirements 9-12: Implement Security Operations, Incident Response, Business Continuity, and Downtime Mode requirements 9-12
- Implement Security Operations, Incident Response, Business Continuity, and Downtime Mode requirements 13-16: Implement Security Operations, Incident Response, Business Continuity, and Downtime Mode requirements 13-16
- Implement Security Operations, Incident Response, Business Continuity, and Downtime Mode requirements 17-17: Implement Security Operations, Incident Response, Business Continuity, and Downtime Mode requirements 17-17

## Tests

- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- undefined: 
- V61-M00-TRACE-01: 
- V61-M01-TRACE-01: 
- V61-M02-TRACE-01: 
- V61-M03-TRACE-01: 
- V61-M04-TRACE-01: 
- V61-M05-TRACE-01: 
- V61-M06-TRACE-01: 
- V61-M07-TRACE-01: 
- V61-M08-TRACE-01: 
- V61-M09-TRACE-01: 
- V61-M10-TRACE-01: 
- V61-M11-TRACE-01: 
- V61-M12-TRACE-01: 
- V61-M13-TRACE-01: 
- V61-M14-TRACE-01: 
- V61-M15-TRACE-01: 
- V61-M16-TRACE-01: 
- V61-M17-TRACE-01: 
- V61-M18-TRACE-01: 
- V61-M19-TRACE-01: 
- V61-M20-TRACE-01: 
- V61-M21-TRACE-01: 
- V61-M22-TRACE-01: 
- V61-M23-TRACE-01: 
- V61-M24-TRACE-01: 
- V61-M25-TRACE-01: 
- V61-M26-TRACE-01: 
- V61-M27-TRACE-01: 
- V61-M28-TRACE-01: 
- V61-M29-TRACE-01: 
- V61-M30-TRACE-01: 
- V61-M31-TRACE-01: 
- V61-M32-TRACE-01: 
- V61-M33-TRACE-01: 
- V61-M34-TRACE-01: 
- V61-M35-TRACE-01: 
- V61-OPENAPI-001: 
- V61-SQL-001: 
