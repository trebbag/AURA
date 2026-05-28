<!-- Generated design handoff from current static shell catalogs and source-trace metadata. Do not treat these docs as runtime behavior authority. -->
# Figma Make / Designer Prompt

Generated: 2026-05-21

## Prompt

You are designing AURA ClinicOS, a commercial-grade outpatient clinic operating-system interface for NP-led and NP-heavy primary-care organizations. Use the current app as a source-traceable static shell draft. Do not invent product behavior. Do not decide backend contracts, database fields, auth logic, RBAC enforcement, audit persistence, clinical decisions, billing decisions, payer actions, event behavior, AI behavior, patient communications, or writeback.

Design a refined Figma system and screen set that preserves the existing app structure: 36 modules, 180 source-backed screens, and 180 routes. The app should feel clinical-grade, operationally precise, calm under pressure, trustworthy, source-grounded, human-review-first, modern enterprise healthcare, dense but readable, safety-aware, and commercially credible.

The current app is not a live product UI. It is a static shell with disabled runtime boundaries. Your design should make those boundaries clear while creating a professional interface foundation for future implementation.

Prioritize the first end-to-end synthetic clinic workflow across M07, M16, and M17 before redesigning the global shell. This workflow spans fifteen existing routes: M07 PreVisit preparation, M16 Rooming review, and M17 NP review. It should feel like one continuous operational experience while making clear that it is synthetic, local, source-linked, and non-executable.

## Visual Goals

- Build a work-focused enterprise healthcare interface, not a marketing site.
- Prioritize scanability, dense operational information, source IDs, status chips, and safety states.
- Use split panes, work queues, sticky context headers, right-side detail drawers, and source-provenance panels where appropriate.
- Keep cards restrained and functional. Avoid decorative hero sections, decorative gradients, and consumer-style dashboards.
- Make disabled and future-human-review actions visually clear without hiding them.
- Preserve healthcare safety boundaries for clinical, billing, infection-control, payer, AI, privacy, and writeback-sensitive areas.

## Required Global States

Design reusable states for: loading, empty, ready/static metadata, needs review, human-review required, validation blocked, source stale, future runtime blocked, permission denied placeholder, safe error, safe unknown route, disabled action, and synthetic-only data.

## Representative Screens To Design First

First workflow route set:

- `/app/m07/pre-visit-command-center`
- `/app/m07/day-before-scrub-board`
- `/app/m07/huddle-board`
- `/app/m07/readiness-lock-console`
- `/app/m07/np-handoff-builder`
- `/app/m16/ma-rooming-cockpit`
- `/app/m16/telehealth-pre-rooming-panel`
- `/app/m16/vitals-protocol-assistant`
- `/app/m16/standing-order-panel`
- `/app/m16/final-handoff-screen`
- `/app/m17/np-decision-cockpit`
- `/app/m17/clinical-agenda-panel`
- `/app/m17/decision-required-list`
- `/app/m17/source-linked-handoff-viewer`
- `/app/m17/supervision-review-queue`

Use synthetic example data only: `Synthetic Visit A`, `Synthetic Visit B`, `Reference Site 01`, `MA Pod 1`, `NP Owner`, `readiness_yellow`, `human_review_required`, `draft_only`, `source_metadata_only`, `metadata_only_not_enforced`, and `auditRef: not_persisted`. Required states are loading, empty, safe error, offline/degraded, permission-denied placeholder, human-review-required, source trace visible, disabled action visible, and local selected-row state.

- M07-S01 Pre-Visit Command Center at /app/m07/pre-visit-command-center: Pre-Visit Command Center is a source-traceable static shell for AURA PreVisit: Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine. It should orient users to the future workflow surface, show safe source metadata, and keep all product behavior disabled until a future SPEC_GAP authorizes runtime behavior.
- M16-S01 MA Rooming Cockpit at /app/m16/ma-rooming-cockpit: MA Rooming Cockpit is a source-traceable static shell for AURA Rooming: Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff. It should orient users to the future workflow surface, show safe source metadata, and keep all product behavior disabled until a future SPEC_GAP authorizes runtime behavior.
- M17-S01 NP Decision Cockpit at /app/m17/np-decision-cockpit: NP Decision Cockpit is a source-traceable static shell for AURA NP Cockpit: NP Decision Cockpit and Encounter Support. It should orient users to the future workflow surface, show safe source metadata, and keep all product behavior disabled until a future SPEC_GAP authorizes runtime behavior.
- M04-S01 Work queue board at /app/m04/work-queue-board: Work queue board is now a synthetic product-facing AURA Work surface. It should show task ownership, due windows, SLA pressure, escalation labels, workflow trace labels, source status, and disabled runtime controls. Source trace belongs in a secondary developer drawer. Do not design task creation, assignment, completion, workflow execution, event emission, audit persistence, writeback, messaging, or live API behavior as active.
- M19-S01 Flow Command Center at /app/m19/flow-command-center: Flow Command Center is a source-traceable static shell for AURA Command Center: Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer. It should orient users to the future workflow surface, show safe source metadata, and keep all product behavior disabled until a future SPEC_GAP authorizes runtime behavior.
- M11-S01 Revenue readiness board at /app/m11/revenue-readiness-board: Revenue readiness board is a source-traceable static shell for AURA RevCycle: Eligibility, Estimates, Payments, Notices, and Financial Experience. It should orient users to the future workflow surface, show safe source metadata, and keep all product behavior disabled until a future SPEC_GAP authorizes runtime behavior.
- M13-S01 QualityGuard registry at /app/m13/qualityguard-registry: QualityGuard registry is a source-traceable static shell for AURA QualityGuard: Measure Logic, Care Gaps, Outcomes, and Structured Reporting. It should orient users to the future workflow surface, show safe source metadata, and keep all product behavior disabled until a future SPEC_GAP authorizes runtime behavior.
- M14-S01 InfectionShield room board at /app/m14/infectionshield-room-board: InfectionShield room board is a source-traceable static shell for AURA InfectionShield: Outpatient Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools. It should orient users to the future workflow surface, show safe source metadata, and keep all product behavior disabled until a future SPEC_GAP authorizes runtime behavior.
- M21-S02 Charge candidate queue at /app/m21/charge-candidate-queue: Charge candidate queue is a source-traceable static shell for AURA Charge Integrity: Claim Readiness, Coding Support, Charge Capture, and Denial Learning. It should orient users to the future workflow surface, show safe source metadata, and keep all product behavior disabled until a future SPEC_GAP authorizes runtime behavior.
- M01-S03 Access review queue at /app/m01/access-review-queue: Access review queue is a source-traceable static shell for AURA Trust: Identity, Access, RBAC/ABAC, Consent, and Privacy Enforcement. It should orient users to the future workflow surface, show safe source metadata, and keep all product behavior disabled until a future SPEC_GAP authorizes runtime behavior.
- M23-S01 Copilot panel at /app/m23/copilot-panel: Copilot panel is a source-traceable static shell for AURA Copilot: AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation. It should orient users to the future workflow surface, show safe source metadata, and keep all product behavior disabled until a future SPEC_GAP authorizes runtime behavior.
- M35-S01 Security operations center at /app/m35/security-operations-center: Security operations center is a source-traceable static shell for AURA Security Operations, Incident Response, Business Continuity, and Downtime Mode. It should orient users to the future workflow surface, show safe source metadata, and keep all product behavior disabled until a future SPEC_GAP authorizes runtime behavior.

## Complete Route And Screen List

M00 AURA Admin Studio: Platform Shell, Tenant Administration, and Configuration Studio
- M00-S01 Tenant setup wizard: /app/m00/tenant-setup-wizard
- M00-S02 Feature flag matrix: /app/m00/feature-flag-matrix
- M00-S03 Rule-pack publish flow: /app/m00/rule-pack-publish-flow
- M00-S04 Configuration diff viewer: /app/m00/configuration-diff-viewer
- M00-S05 Environment readiness board: /app/m00/environment-readiness-board

M01 AURA Trust: Identity, Access, RBAC/ABAC, Consent, and Privacy Enforcement
- M01-S01 Role builder: /app/m01/role-builder
- M01-S02 Entra group mapping: /app/m01/entra-group-mapping
- M01-S03 Access review queue: /app/m01/access-review-queue
- M01-S04 Break-glass console: /app/m01/break-glass-console
- M01-S05 Consent/ROI viewer: /app/m01/consent-roi-viewer

M02 AURA Flow RTLS: Clinic Digital Twin and RTLS Fusion Engine
- M02-S01 Live clinic map: /app/m02/live-clinic-map
- M02-S02 RTLS anchor health board: /app/m02/rtls-anchor-health-board
- M02-S03 Location confidence timeline: /app/m02/location-confidence-timeline
- M02-S04 Asset proximity view: /app/m02/asset-proximity-view
- M02-S05 RTLS simulation console: /app/m02/rtls-simulation-console

M03 AURA Readiness Graph: Visit Readiness Graph and Shared Encounter State
- M03-S01 Visit Readiness Graph canvas: /app/m03/visit-readiness-graph-canvas
- M03-S02 Score dissection drawer: /app/m03/score-dissection-drawer
- M03-S03 Patient-state timeline: /app/m03/patient-state-timeline
- M03-S04 Stop/warning logic panel: /app/m03/stop-warning-logic-panel
- M03-S05 Cross-module dependency view: /app/m03/cross-module-dependency-view

M04 AURA Work: Event Fabric, Workflow Engine, Task Orchestration, and Work Queues
- M04-S01 Work queue board: /app/m04/work-queue-board
- M04-S02 Task SLA heatmap: /app/m04/task-sla-heatmap
- M04-S03 Workflow run inspector: /app/m04/workflow-run-inspector
- M04-S04 Escalation chain viewer: /app/m04/escalation-chain-viewer
- M04-S05 Temporal execution trace: /app/m04/temporal-execution-trace

M05 AURA Panel: Panel Intelligence and Proactive Outreach Engine
- M05-S01 Panel risk registry: /app/m05/panel-risk-registry
- M05-S02 Outreach campaign builder: /app/m05/outreach-campaign-builder
- M05-S03 Recall gap board: /app/m05/recall-gap-board
- M05-S04 No-show risk segmenter: /app/m05/no-show-risk-segmenter
- M05-S05 Value-based opportunity explorer: /app/m05/value-based-opportunity-explorer

M06 AURA Access: Scheduling, Access, Visit-Type Optimization, and Capacity Design
- M06-S01 Smart schedule board: /app/m06/smart-schedule-board
- M06-S02 Capacity simulator: /app/m06/capacity-simulator
- M06-S03 Visit type classifier: /app/m06/visit-type-classifier
- M06-S04 Slot template studio: /app/m06/slot-template-studio
- M06-S05 Provider/MA continuity map: /app/m06/provider-ma-continuity-map

M07 AURA PreVisit: Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine
- M07-S01 Pre-Visit Command Center: /app/m07/pre-visit-command-center
- M07-S02 Day-before scrub board: /app/m07/day-before-scrub-board
- M07-S03 Huddle board: /app/m07/huddle-board
- M07-S04 Readiness lock console: /app/m07/readiness-lock-console
- M07-S05 NP handoff builder: /app/m07/np-handoff-builder

M08 AURA FrontDesk: Registration, Patient Identity, Consent, and Front Desk Readiness
- M08-S01 Front Desk Cockpit: /app/m08/front-desk-cockpit
- M08-S02 Identity verification panel: /app/m08/identity-verification-panel
- M08-S03 Eligibility exception drawer: /app/m08/eligibility-exception-drawer
- M08-S04 Financial script assistant: /app/m08/financial-script-assistant
- M08-S05 Check-in queue: /app/m08/check-in-queue

M09 AURA Records: Records, HIE, ADT, Diagnostics, and External Data Retrieval
- M09-S01 Records retrieval workbench: /app/m09/records-retrieval-workbench
- M09-S02 ADT event feed: /app/m09/adt-event-feed
- M09-S03 Outside-document summarizer: /app/m09/outside-document-summarizer
- M09-S04 Missing data queue: /app/m09/missing-data-queue
- M09-S05 Source provenance viewer: /app/m09/source-provenance-viewer

M10 AURA Medication Sentinel: Medication and Pharmacy Intelligence
- M10-S01 Medication review workbench: /app/m10/medication-review-workbench
- M10-S02 Fill history timeline: /app/m10/fill-history-timeline
- M10-S03 Formulary barrier queue: /app/m10/formulary-barrier-queue
- M10-S04 PDMP workflow tracker: /app/m10/pdmp-workflow-tracker
- M10-S05 Refill synchronization panel: /app/m10/refill-synchronization-panel

M11 AURA RevCycle: Eligibility, Estimates, Payments, Notices, and Financial Experience
- M11-S01 Revenue readiness board: /app/m11/revenue-readiness-board
- M11-S02 Estimate/GFE workbench: /app/m11/estimate-gfe-workbench
- M11-S03 Patient responsibility panel: /app/m11/patient-responsibility-panel
- M11-S04 Payment-plan assistant: /app/m11/payment-plan-assistant
- M11-S05 Financial-assistance router: /app/m11/financial-assistance-router

M12 AURA Auth: Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention
- M12-S01 Payer rules library: /app/m12/payer-rules-library
- M12-S02 Authorization workbench: /app/m12/authorization-workbench
- M12-S03 Referral tracker: /app/m12/referral-tracker
- M12-S04 Medical necessity checker: /app/m12/medical-necessity-checker
- M12-S05 Denial-prevention queue: /app/m12/denial-prevention-queue

M13 AURA QualityGuard: Measure Logic, Care Gaps, Outcomes, and Structured Reporting
- M13-S01 QualityGuard registry: /app/m13/qualityguard-registry
- M13-S02 Care gap workbench: /app/m13/care-gap-workbench
- M13-S03 Measure definition studio: /app/m13/measure-definition-studio
- M13-S04 Structured exclusion panel: /app/m13/structured-exclusion-panel
- M13-S05 Outcome trend explorer: /app/m13/outcome-trend-explorer

M14 AURA InfectionShield: Outpatient Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools
- M14-S01 InfectionShield room board: /app/m14/infectionshield-room-board
- M14-S02 PPE readiness panel: /app/m14/ppe-readiness-panel
- M14-S03 Cleaning task board: /app/m14/cleaning-task-board
- M14-S04 Exposure reconstruction graph: /app/m14/exposure-reconstruction-graph
- M14-S05 Equipment contamination queue: /app/m14/equipment-contamination-queue

M15 AURA CareOps: Care Management Opportunity Engine for TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN
- M15-S01 CareOps eligibility registry: /app/m15/careops-eligibility-registry
- M15-S02 TCM command flow: /app/m15/tcm-command-flow
- M15-S03 CCM/APCM enrollment panel: /app/m15/ccm-apcm-enrollment-panel
- M15-S04 RPM device board: /app/m15/rpm-device-board
- M15-S05 Care plan builder: /app/m15/care-plan-builder

M16 AURA Rooming: Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff
- M16-S01 MA Rooming Cockpit: /app/m16/ma-rooming-cockpit
- M16-S02 Telehealth pre-rooming panel: /app/m16/telehealth-pre-rooming-panel
- M16-S03 Vitals protocol assistant: /app/m16/vitals-protocol-assistant
- M16-S04 Standing order panel: /app/m16/standing-order-panel
- M16-S05 Final handoff screen: /app/m16/final-handoff-screen

M17 AURA NP Cockpit: NP Decision Cockpit and Encounter Support
- M17-S01 NP Decision Cockpit: /app/m17/np-decision-cockpit
- M17-S02 Clinical agenda panel: /app/m17/clinical-agenda-panel
- M17-S03 Decision-required list: /app/m17/decision-required-list
- M17-S04 Source-linked handoff viewer: /app/m17/source-linked-handoff-viewer
- M17-S05 Supervision review queue: /app/m17/supervision-review-queue

M18 AURA Patient Concierge: Patient Engagement Platform
- M18-S01 Patient Concierge inbox: /app/m18/patient-concierge-inbox
- M18-S02 SMS/web campaign builder: /app/m18/sms-web-campaign-builder
- M18-S03 Digital forms portal: /app/m18/digital-forms-portal
- M18-S04 Wayfinding/wait-time board: /app/m18/wayfinding-wait-time-board
- M18-S05 Patient financial message console: /app/m18/patient-financial-message-console

M19 AURA Command Center: Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer
- M19-S01 Flow Command Center: /app/m19/flow-command-center
- M19-S02 Dynamic sequence optimizer: /app/m19/dynamic-sequence-optimizer
- M19-S03 Staff load map: /app/m19/staff-load-map
- M19-S04 Bottleneck root-cause card: /app/m19/bottleneck-root-cause-card
- M19-S05 Autopilot recommendation queue: /app/m19/autopilot-recommendation-queue

M20 AURA AssetOps: Rooms, Environmental Services, Equipment, Supplies, and Asset Command
- M20-S01 Asset command board: /app/m20/asset-command-board
- M20-S02 Supply par-level panel: /app/m20/supply-par-level-panel
- M20-S03 EVS turnover queue: /app/m20/evs-turnover-queue
- M20-S04 Equipment cleaning status: /app/m20/equipment-cleaning-status
- M20-S05 Inventory event timeline: /app/m20/inventory-event-timeline

M21 AURA Charge Integrity: Claim Readiness, Coding Support, Charge Capture, and Denial Learning
- M21-S01 ClaimGuard prebill board: /app/m21/claimguard-prebill-board
- M21-S02 Charge candidate queue: /app/m21/charge-candidate-queue
- M21-S03 Documentation gap panel: /app/m21/documentation-gap-panel
- M21-S04 Risk-adjustment evidence viewer: /app/m21/risk-adjustment-evidence-viewer
- M21-S05 Denial learning console: /app/m21/denial-learning-console

M22 AURA Intelligence: Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence
- M22-S01 Executive intelligence dashboard: /app/m22/executive-intelligence-dashboard
- M22-S02 Quality/revenue/outcomes cockpit: /app/m22/quality-revenue-outcomes-cockpit
- M22-S03 Equity stratification explorer: /app/m22/equity-stratification-explorer
- M22-S04 Forecasting studio: /app/m22/forecasting-studio
- M22-S05 Metric drilldown workbench: /app/m22/metric-drilldown-workbench

M23 AURA Copilot: AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation
- M23-S01 Copilot panel: /app/m23/copilot-panel
- M23-S02 Agent run inspector: /app/m23/agent-run-inspector
- M23-S03 Prompt registry: /app/m23/prompt-registry
- M23-S04 Tool approval queue: /app/m23/tool-approval-queue
- M23-S05 RAG source viewer: /app/m23/rag-source-viewer

M24 AURA Govern: AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence
- M24-S01 AI governance console: /app/m24/ai-governance-console
- M24-S02 Model registry: /app/m24/model-registry
- M24-S03 Bias/drift monitor: /app/m24/bias-drift-monitor
- M24-S04 Human override audit: /app/m24/human-override-audit
- M24-S05 Regulatory boundary board: /app/m24/regulatory-boundary-board

M25 AURA Integrate: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries
- M25-S01 Integration hub: /app/m25/integration-hub
- M25-S02 FHIR mapping viewer: /app/m25/fhir-mapping-viewer
- M25-S03 HL7 v2 feed monitor: /app/m25/hl7-v2-feed-monitor
- M25-S04 X12 transaction dashboard: /app/m25/x12-transaction-dashboard
- M25-S05 RTLS adapter console: /app/m25/rtls-adapter-console

M26 AURA Data: Data Platform, Knowledge Graph, Warehouse, Search, and Retention
- M26-S01 Data Cloud console: /app/m26/data-cloud-console
- M26-S02 Knowledge graph explorer: /app/m26/knowledge-graph-explorer
- M26-S03 Search/vector admin: /app/m26/search-vector-admin
- M26-S04 Retention policy board: /app/m26/retention-policy-board
- M26-S05 Data quality monitor: /app/m26/data-quality-monitor

M27 AURA VirtualCare: Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface
- M27-S01 Hybrid care board: /app/m27/hybrid-care-board
- M27-S02 Telehealth queue: /app/m27/telehealth-queue
- M27-S03 RPM/RTM signal monitor: /app/m27/rpm-rtm-signal-monitor
- M27-S04 Remote escalation panel: /app/m27/remote-escalation-panel
- M27-S05 Device onboarding workflow: /app/m27/device-onboarding-workflow

M28 AURA Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration
- M28-S01 Rules Studio: /app/m28/rules-studio
- M28-S02 Standing order builder: /app/m28/standing-order-builder
- M28-S03 Payer rule editor: /app/m28/payer-rule-editor
- M28-S04 Stop logic matrix: /app/m28/stop-logic-matrix
- M28-S05 Simulation test harness: /app/m28/simulation-test-harness

M29 AURA Excellence: Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop
- M29-S01 Excellence Loop board: /app/m29/excellence-loop-board
- M29-S02 Defect log: /app/m29/defect-log
- M29-S03 Training assignment tracker: /app/m29/training-assignment-tracker
- M29-S04 Root cause analysis canvas: /app/m29/root-cause-analysis-canvas
- M29-S05 Improvement experiment tracker: /app/m29/improvement-experiment-tracker

M30 AURA Primary Care Service Playbook Engine
- M30-S01 Primary care service playbook home: /app/m30/primary-care-service-playbook-home
- M30-S02 AWV/IPPE playbook builder: /app/m30/awv-ippe-playbook-builder
- M30-S03 TCM playbook command view: /app/m30/tcm-playbook-command-view
- M30-S04 Chronic disease follow-up playbook: /app/m30/chronic-disease-follow-up-playbook
- M30-S05 Procedure vaccine lab service guardrail board: /app/m30/procedure-vaccine-lab-service-guardrail-board

M31 AURA Specialty Pack Framework and Enterprise Multispecialty Expansion
- M31-S01 Specialty pack catalog: /app/m31/specialty-pack-catalog
- M31-S02 Specialty workflow composer: /app/m31/specialty-workflow-composer
- M31-S03 Specialty UI pack previewer: /app/m31/specialty-ui-pack-previewer
- M31-S04 Specialty metric and RCM mapper: /app/m31/specialty-metric-and-rcm-mapper
- M31-S05 Specialty deployment simulator: /app/m31/specialty-deployment-simulator

M32 AURA Supervision, Medical Director, Credentialing, and Chart Review Operations
- M32-S01 Supervision assignment board: /app/m32/supervision-assignment-board
- M32-S02 Chart review queue: /app/m32/chart-review-queue
- M32-S03 Medical director oversight console: /app/m32/medical-director-oversight-console
- M32-S04 Credentialing and payer enrollment tracker: /app/m32/credentialing-and-payer-enrollment-tracker
- M32-S05 Scope policy matrix: /app/m32/scope-policy-matrix

M33 AURA Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio
- M33-S01 Value-based contract cockpit: /app/m33/value-based-contract-cockpit
- M33-S02 Stars and HEDIS performance studio: /app/m33/stars-and-hedis-performance-studio
- M33-S03 Risk adjustment review board: /app/m33/risk-adjustment-review-board
- M33-S04 Payer attribution explorer: /app/m33/payer-attribution-explorer
- M33-S05 Incentive opportunity modeler: /app/m33/incentive-opportunity-modeler

M34 AURA Developer Platform, SDK, Internal Tools, and Codex Build Harness
- M34-S01 Developer portal home: /app/m34/developer-portal-home
- M34-S02 SDK explorer: /app/m34/sdk-explorer
- M34-S03 API key and environment console: /app/m34/api-key-and-environment-console
- M34-S04 Sandbox data seeder: /app/m34/sandbox-data-seeder
- M34-S05 Codex build harness dashboard: /app/m34/codex-build-harness-dashboard

M35 AURA Security Operations, Incident Response, Business Continuity, and Downtime Mode
- M35-S01 Security operations center: /app/m35/security-operations-center
- M35-S02 Incident response console: /app/m35/incident-response-console
- M35-S03 Downtime command board: /app/m35/downtime-command-board
- M35-S04 Business continuity runbook viewer: /app/m35/business-continuity-runbook-viewer
- M35-S05 Recovery drill simulator: /app/m35/recovery-drill-simulator

## Required Data Examples

Use only synthetic mock values like these. Do not create patient-like identities, external IDs, clinical free text, billing free text, AI output, secrets, tokens, coordinates, or payload snippets.

```json
{
  "tenantLabel": "AURA Reference Clinic",
  "siteLabel": "Reference Site 01",
  "moduleId": "M07",
  "screenId": "M07-S01",
  "route": "/app/m07/pre-visit-command-center",
  "queueLabel": "Synthetic readiness worklist",
  "openItemCount": 18,
  "reviewStatus": "human_review_required",
  "sourceStatus": "source_metadata_only",
  "runtimeStatus": "disabled_static_shell",
  "auditRef": "not_persisted",
  "permissions": "metadata_only_not_enforced",
  "actionState": "disabled_until_future_spec_gap"
}
```

Additional synthetic examples should use labels such as "Synthetic schedule board", "Synthetic revenue review queue", "Synthetic room safety board", "Synthetic medication metadata review", "Draft-only AI governance placeholder", and "Synthetic security readiness board".

## Required Screen Anatomy

Each screen should include:

- Persistent app shell and module navigation.
- Sticky context header with module ID, screen ID, route, source-backed status, and disabled behavior flag.
- Primary operational region appropriate to the screen archetype: board, registry, timeline, wizard, studio, simulator, command center, analysis viewer, or focused panel.
- Right-side or bottom detail/provenance panel with source references, operation IDs where available, event names where available, RBAC labels, and test references.
- Disabled future action area with clear labels and human-review requirements.
- Synthetic-only/no-PHI notice.
- Loading, empty, error, permission-denied, and future-runtime-blocked states.
- Responsive mobile version that stacks panels while preserving source IDs and safety boundaries.

## Do Not Design As Active

Do not design any state that appears to actually submit charges, place orders, approve diagnoses, finalize medical necessity, route real workflows, send patient messages, call payer/EHR systems, run AI, emit events, write back to a system, enforce RBAC, persist audit records, provision cloud resources, or operate on real patient data. Show these as disabled, future, or human-review-required states only.

## Current Built Product Slice To Prioritize In Figma

Prioritize these seven implemented synthetic workflow routes as the first detailed Figma pass:

- `/app/m07/pre-visit-command-center`
- `/app/m07/day-before-scrub-board`
- `/app/m07/huddle-board`
- `/app/m07/readiness-lock-console`
- `/app/m07/np-handoff-builder`
- `/app/m16/final-handoff-screen`
- `/app/m17/source-linked-handoff-viewer`

Use mock values such as `Synthetic Visit A`, `Reference Site 01`, `MA Pod 1`, `NP Owner`, `readiness_yellow`, `human_review_required`, `draft_only`, `not_persisted`, and `m07-m16-m17-synthetic-handoff-bridge`.

Visual goal: make the M07 workflow feel like an operational workbench that hands a concise source-linked draft to M16 Rooming and M17 NP Cockpit. The bridge views should look useful and credible, but every high-risk control must be visibly disabled and labeled as non-executable. Do not design the M16 or M17 bridge as rooming completion, handoff acknowledgement, clinical decision support, chart review, supervision review, writeback, messaging, audit persistence, workflow routing, or AI behavior.
## Updated Figma Priority After M16/M17 Workbenches

Expand the detailed Figma pass from seven routes to all fifteen built synthetic workflow routes:

- `/app/m07/pre-visit-command-center`
- `/app/m07/day-before-scrub-board`
- `/app/m07/huddle-board`
- `/app/m07/readiness-lock-console`
- `/app/m07/np-handoff-builder`
- `/app/m16/ma-rooming-cockpit`
- `/app/m16/telehealth-pre-rooming-panel`
- `/app/m16/vitals-protocol-assistant`
- `/app/m16/standing-order-panel`
- `/app/m16/final-handoff-screen`
- `/app/m17/np-decision-cockpit`
- `/app/m17/clinical-agenda-panel`
- `/app/m17/decision-required-list`
- `/app/m17/source-linked-handoff-viewer`
- `/app/m17/supervision-review-queue`

For M16, design a synthetic MA rooming workbench with selected visit cards, rooming readiness labels, telehealth readiness labels, vitals protocol labels, standing-order safety labels, and a final handoff receiver. Use only synthetic labels such as `Synthetic Visit A`, `MA Pod 1`, `readiness_yellow`, `source_metadata_only`, and `human_review_required`.

For M17, design a read-only NP cockpit that receives the M07/M16 context as labels only. Include NP readiness context, agenda labels, decision-needed labels, source-linked handoff labels, and supervision review labels. Do not include clinical note text, diagnosis text, medication text, orders, coding, charge capture, medical necessity, AI-generated content, or patient identifiers.

All M16/M17 high-risk actions must remain visibly disabled: rooming completion, vitals recording, screening, standing-order execution, telehealth verification, red-flag triage, handoff acknowledgement/finalization, NP decision support, prompt acknowledgement, chart-review completion, supervision routing, medical-director review, writeback, audit persistence, messaging, workflow routing, and event emission.

## Product-Grade Correction Note

Do not copy the early source/debug scaffold screenshots as the visual target. The source IDs, generated contract references, event names, RBAC labels, and test references are still important for engineering review, but they should live in secondary source-trace drawers or review panels rather than dominate the first viewport.

For Figma, treat the M07/M16/M17 slice as a clinic operations workflow:

- M07 should feel like a PreVisit command workbench for schedule readiness, staff ownership, blockers, huddle preparation, readiness lock review, and draft NP handoff.
- M16 should feel like a read-only rooming readiness workbench that carries M07 context forward without completing rooming, recording vitals, screening, executing standing orders, or finalizing a handoff.
- M17 should feel like a read-only NP review cockpit that starts from staff-prepared context without diagnosis, orders, prompt acknowledgement, chart-review completion, coding, charges, medical necessity, AI output, or writeback.
- The shared route rail should communicate the clinic workflow path, not a spec index.
- The shared workflow rail should be compact by default: show the three phases first, the active route context second, and put the full fifteen-route inventory behind a disclosure or secondary navigation affordance.
- Safety boundaries should be compact, visible, and calm: "Synthetic review mode", "No PHI", "No writeback", "Actions disabled", and "Not persisted".
- Source trace and implementation controls should be available for reviewers but visually secondary.

## M07 Product UI Recovery Sprint

Use the current M07 screens as the first high-fidelity AURA ClinicOS product reference. The M07 experience should look like a real PreVisit operating workbench for tomorrow's clinic day, not a source-trace scaffold.

Design these five routes in detail:

- `/app/m07/pre-visit-command-center`
- `/app/m07/day-before-scrub-board`
- `/app/m07/huddle-board`
- `/app/m07/readiness-lock-console`
- `/app/m07/np-handoff-builder`

Represent the reference clinic with four NP/MA pods and synthetic patient cards:

- `Synthetic Patient A`: AWV + vaccine readiness, `NP Owner`, `MA Pod 1`, `readiness_yellow`, 30-minute visit.
- `Synthetic Patient B`: TCM + labs readiness, `Supervised NP 1`, `MA Pod 2`, `readiness_red`, 40-minute exception.
- `Synthetic Patient C`: chronic follow-up + RPM readiness, `Supervised NP 2`, `MA Pod 3`, `readiness_green`, 30-minute visit.
- `Synthetic Patient D`: preventive + E/M telehealth urgent/same-day readiness, `Supervised NP 3`, `MA Pod 4`, `readiness_black`, 30-minute visit.

Each M07 screen should include readiness score breakdowns for clinical prep, revenue prep, quality prep, patient prep, and NP prep. Include product-realistic fields for source status, payer/auth/estimate status, quality gaps, medication issues, records status, care-management opportunity, infection/rooming caveat, huddle exception, and final NP handoff preview.

Visual goal: first viewport should communicate "this is tomorrow's clinic-day PreVisit cockpit." Put developer/source traceability in a secondary drawer or footer. Keep safety controls visible but calm: `Synthetic data`, `No PHI`, `Local UI only`, `No writeback`, `Actions disabled`, `not_persisted`.

Do not design live completion, assignment, escalation, readiness lock finalization, huddle publication, handoff publication, EHR/PM writeback, audit persistence, patient messaging, event emission, RBAC enforcement, AI output, clinical decisioning, billing/coding/claim action, or infection-control action. All high-risk buttons must remain disabled or clearly mock-only.

## Clinic-Day Readiness Expansion

The next implemented product slice extends the first workflow into a 40-route synthetic clinic-day readiness cockpit. Figma should now treat these modules as one connected clinic-day operating surface:

- M03 Readiness Graph: readiness spine, dependency blockers, stop/warning labels, source-link labels, and disabled readiness lock/score controls.
- M08 FrontDesk: check-in queue, identity/consent/eligibility readiness labels, and disabled verification/check-in/message controls.
- M07 PreVisit: schedule readiness, task ownership, huddle prep, readiness lock review, and draft NP handoff.
- M11 RevCycle: eligibility, estimate/GFE, responsibility, payment-plan, and financial-assistance readiness labels with all revenue actions disabled.
- M13 QualityGuard: care-gap, measure-context, exclusion-review, and trend labels with all quality determinations disabled.
- M16 Rooming: read-only rooming readiness and handoff receiver.
- M17 NP Cockpit: read-only NP review and source-linked handoff viewer.
- M19 Command Center: cross-module flow, staffing, bottleneck, and readiness-exception rollup with optimizer/autopilot disabled.

Visual goal: make the app feel like tomorrow's clinic-day command system. The first viewport should show the module purpose, selected synthetic visit, readiness/blocker labels, and a compact 8-phase clinic-day rail. Put the full 40-route inventory behind a disclosure. Keep source trace and implementation controls available, but secondary.

Use only safe mock labels such as `Synthetic Visit A`, `Reference Site 01`, `Tomorrow clinic day`, `MA Pod 1`, `NP Owner`, `readiness_yellow`, `dependency review open`, `front-desk readiness review`, `revenue readiness review`, `quality readiness review`, `source_metadata_only`, `human_review_required`, and `not_persisted`.

Do not design this as live identity verification, eligibility checking, estimate generation, payment collection, quality-gap closure, clinical appropriateness review, flow optimization, staffing assignment, autopilot recommendation execution, audit persistence, writeback, messaging, RBAC enforcement, or API-driven product behavior.

## InfectionShield Safety Slice Addition

Also include M14 as a dedicated synthetic safety-adjacent slice connected to the clinic-day cockpit:

- `/app/m14/infectionshield-room-board`
- `/app/m14/ppe-readiness-panel`
- `/app/m14/cleaning-task-board`
- `/app/m14/exposure-reconstruction-graph`
- `/app/m14/equipment-contamination-queue`

Design M14 as a calm outpatient safety readiness surface for room readiness, PPE readiness, cleaning status, exposure-review labels, and equipment readiness. Use a compact five-screen InfectionShield safety loop and selected synthetic safety context cards. Use only labels such as `Synthetic Safety Context A`, `Reference Site 01`, `Room Readiness Zone 1`, `EVS / cleaning staff`, `safety_yellow`, `room_release_blocked_until_human_review`, `source_metadata_only`, and `not_persisted`.

Do not design M14 as live infection-risk screening, direct-rooming, telehealth conversion, room assignment, room release, cleaning task creation/completion, cleaning verification, contact-time timing, PPE confirmation, inventory update, equipment-cleaning record, exposure reconstruction, exposure-window calculation, patient instruction, staff-location analytics, infection-control policy override, audit persistence, event emission, workflow routing, writeback, API call, or product behavior. All high-risk controls should remain visibly disabled.

## CareOps Continuity Slice Addition

Also include M15 as a synthetic care-management continuity slice connected to the clinic-day cockpit:

- `/app/m15/careops-eligibility-registry`
- `/app/m15/tcm-command-flow`
- `/app/m15/ccm-apcm-enrollment-panel`
- `/app/m15/rpm-device-board`
- `/app/m15/care-plan-builder`

Design M15 as a calm care-management readiness review surface for opportunity review, TCM continuity, CCM/APCM enrollment readiness, RPM device readiness, and draft care-plan context. Use a compact five-screen CareOps continuity loop and selected synthetic CareOps context cards. Use only labels such as `Synthetic CareOps Context A`, `Reference Site 01`, `RN care manager`, `careops_yellow`, `program review label`, `consent review blocked`, `source_metadata_only`, `human_review_required`, and `not_persisted`.

Do not design M15 as live eligibility detection, clinical appropriateness determination, payer coverage determination, program activation, enrollment, consent capture, care-plan creation or approval, monthly service-period opening, time/activity tracking, billing readiness calculation, duplicate-billing clearance, TCM workflow start, RPM device assignment, care-management task routing, patient outreach, audit persistence, event emission, workflow routing, writeback, API call, RBAC enforcement, AI output, or product behavior. All high-risk controls should remain visibly disabled.

## Charge Integrity Review Slice Addition

Also include M21 as a synthetic revenue-integrity review slice connected to the clinic-day and CareOps continuity workflow:

- `/app/m21/claimguard-prebill-board`
- `/app/m21/charge-candidate-queue`
- `/app/m21/documentation-gap-panel`
- `/app/m21/risk-adjustment-evidence-viewer`
- `/app/m21/denial-learning-console`

Design M21 as a calm Charge Integrity review surface for prebill readiness, charge-candidate review, documentation gap review, risk-adjustment evidence labels, and denial-learning labels. Use a compact five-screen Charge Integrity review loop and selected synthetic charge-review context cards. Use only labels such as `Synthetic Charge Review A`, `Reference Site 01`, `Revenue integrity specialist`, `Billing lead`, `claimguard_yellow`, `documentation readiness review`, `charge candidate review`, `risk evidence review`, `denial learning review`, `source_metadata_only`, `human_review_required`, and `not_persisted`.

Do not design M21 as live claim scoring, charge candidate creation, documentation-hold creation, coding review completion, medical-necessity finalization, risk-adjustment evaluation, risk-adjustment finalization, denial root-cause logging, denial fix creation, appeal submission, claim submission, payer export, payment collection, collections pressure, denial of care, audit persistence, event emission, workflow routing, writeback, API call, RBAC enforcement, AI output, clinical decisioning, billing/coding/claim action, or product behavior. All high-risk controls should remain visibly disabled.

## Ordered Vertical Slice Continuation Prompt Addendum

Extend the AURA ClinicOS prototype from the M07 reference slice into the ordered vertical slices for M08, M16, M17, M04, and M03. Keep the design product-first and realistic, with source trace hidden in a collapsed developer drawer.

Build the following route groups as synthetic, non-runtime product surfaces:

- M08 FrontDesk: arrival cockpit, identity/consent review, eligibility exception review, financial script boundary, and check-in queue. Show arrival cards, identity status, consent status, eligibility status, estimate readiness, front-desk exception labels, owners, due windows, and disabled check-in/payment/message/eligibility actions.
- M16 Rooming: MA rooming cockpit, telehealth pre-rooming, vitals protocol, standing-order safety, and final handoff receiver. Show rooming queue context, source-linked handoff labels, rooming caveats, telehealth readiness, vitals placeholders, and disabled rooming/writeback/order controls.
- M17 NP Cockpit: NP decision cockpit, clinical agenda labels, decision-required list, source-linked handoff viewer, and supervision review queue. Show read-only staff-prep context, decisions-needed labels, supervision chart-review labels, unresolved blockers, and disabled acknowledge/finalize/order/coding controls.
- M04 Work: task queue, SLA heatmap, workflow run inspector, escalation chain, and Temporal trace view. Show synthetic work items, owners, due windows, SLA pressure, workflow labels, escalation labels, and disabled task/workflow/event/replay/dead-letter controls.
- M03 Readiness Graph: visit readiness canvas, score dissection, state timeline, stop/warning panel, and dependency view. Show readiness score labels, domain breakdown labels, cross-module blockers, M04 work dependencies, stop/warning labels, and disabled calculation/lock/source-link/workflow controls.

Use synthetic labels only: Synthetic Patient A-D, Reference Site 01, MA Pod 1-4, NP Owner, readiness_green/yellow/red/black, not_persisted, source_metadata_only, and human_review_required. Do not introduce PHI-like identifiers, clinical free text, billing free text, AI output, live integration data, or product-readiness claims.

## Next Clinic-Day Vertical Slice Prompt Addendum

Continue the prototype with product-first vertical slices for M11 RevCycle, M13 QualityGuard, and M19 Command Center. These should feel like real AURA ClinicOS operating surfaces while remaining synthetic and non-runtime.

Route groups:

- M11 RevCycle: `/app/m11/revenue-readiness-board`, `/app/m11/estimate-gfe-workbench`, `/app/m11/patient-responsibility-panel`, `/app/m11/payment-plan-assistant`, `/app/m11/financial-assistance-router`.
- M13 QualityGuard: `/app/m13/qualityguard-registry`, `/app/m13/care-gap-workbench`, `/app/m13/measure-definition-studio`, `/app/m13/structured-exclusion-panel`, `/app/m13/outcome-trend-explorer`.
- M19 Command Center: `/app/m19/flow-command-center`, `/app/m19/dynamic-sequence-optimizer`, `/app/m19/staff-load-map`, `/app/m19/bottleneck-root-cause-card`, `/app/m19/autopilot-recommendation-queue`.

Each module should use a product hero, selected synthetic visit cards, readiness/context tiles, module-specific workbench cards, PHI-safe loading/empty/error/degraded/permission/human-review states, disabled action rail, and a collapsed source-trace drawer.

Use realistic synthetic labels only: `Synthetic Patient A-D`, `Reference Site 01`, `Tomorrow clinic day`, `first_wave_review`, `exception_watch`, `source_metadata_only`, `human_review_required`, and `not_persisted`.

Do not design live payer calls, estimate/GFE calculation, payment collection, financial-assistance routing, quality-measure evaluation, care-gap closure, exclusion recording, quality reporting, flow optimization, staff assignment, intervention approval, autopilot execution, APIs, persistence, audit writes, workflow routing, writeback, patient messaging, AI, diagnosis, orders, coding, charges, claims, medical necessity, denial of care, or product-readiness claims.

## PreVisit Support Vertical Slice Prompt Addendum

Continue the prototype with product-first support slices for M05 Panel, M06 Access, M09 Records, M10 Medication Sentinel, and M12 Auth. These should feel like real AURA ClinicOS PreVisit support surfaces while remaining synthetic and non-runtime.

Route groups:

- M05 Panel: `/app/m05/panel-risk-registry`, `/app/m05/outreach-campaign-builder`, `/app/m05/recall-gap-board`, `/app/m05/no-show-risk-segmenter`, `/app/m05/value-based-opportunity-explorer`.
- M06 Access: `/app/m06/smart-schedule-board`, `/app/m06/capacity-simulator`, `/app/m06/visit-type-classifier`, `/app/m06/slot-template-studio`, `/app/m06/provider-ma-continuity-map`.
- M09 Records: `/app/m09/records-retrieval-workbench`, `/app/m09/adt-event-feed`, `/app/m09/outside-document-summarizer`, `/app/m09/missing-data-queue`, `/app/m09/source-provenance-viewer`.
- M10 Medication Sentinel: `/app/m10/medication-review-workbench`, `/app/m10/fill-history-timeline`, `/app/m10/formulary-barrier-queue`, `/app/m10/pdmp-workflow-tracker`, `/app/m10/refill-synchronization-panel`.
- M12 Auth: `/app/m12/payer-rules-library`, `/app/m12/authorization-workbench`, `/app/m12/referral-tracker`, `/app/m12/medical-necessity-checker`, `/app/m12/denial-prevention-queue`.

Each module should use a product hero, selected synthetic visit cards, support/readiness tiles, module-specific workbench cards, PHI-safe loading/empty/error/degraded/permission/human-review states, disabled action rail, and a collapsed source-trace drawer.

Use safe labels only: `Synthetic Patient A-D`, `Reference Site 01`, `first_wave_review`, `exception_watch`, `source_metadata_only`, `human_review_required`, and `not_persisted`.

Do not design live outreach, appointment booking, slot reservation, visit-type classification, capacity simulation, external record retrieval, ADT ingestion, outside-document summarization, missing-data task creation, medication reconciliation, fill-history interpretation, formulary action, PDMP query, refill synchronization, payer-rule evaluation, prior authorization submission, referral tracking, medical-necessity determination, denial prevention, APIs, persistence, audit writes, workflow routing, writeback, patient messaging, AI, clinical decisions, billing/coding/claim actions, or product-readiness claims.

## Remaining Module Vertical Slice Prompt Addendum

Complete the prototype with product-first synthetic review surfaces for the remaining modules:

- M00 Admin Studio, M01 Trust, M02 Flow RTLS.
- M18 Patient Concierge and M20 AssetOps.
- M22 Intelligence, M23 Copilot, M24 Govern, M25 Integrate, M26 Data, M27 VirtualCare, M28 Rules Studio, M29 Excellence.
- M30 Primary Care Service Playbook, M31 Specialty Pack, M32 Supervision, M33 Value-Based Contract, M34 Developer Platform, M35 Security Operations.

Each module should keep its five existing source-backed routes and use the shared product pattern: product hero, primary user/persona chips, readiness-domain chips, synthetic workstream selector, module-specific stage-flow cards, readiness score breakdown, module-specific workbench cards, selected workstream detail, PHI-safe state pack, disabled action rail, and collapsed source-trace drawer.

Use safe labels only: module IDs, screen IDs, route paths, module-specific owner roles, readiness-domain labels, stage labels, synthetic workstream labels, `source_metadata_only`, `readiness_yellow`, `readiness_green`, `human_review_required`, and `not_persisted`.

Design should make the modules feel like AURA ClinicOS product surfaces, not debug/source-trace shells. Keep source trace available but secondary.

The current product-depth implementation includes module-specific product briefs, persona labels, readiness domains, workstreams, and stage flows for all remaining modules. Preserve that specificity in Figma. M00 should feel like platform administration, M01 like trust/access governance, M02 like digital-twin visibility, M18 like concierge review, M20 like asset operations, M22 like executive intelligence, M23 like draft-only copilot governance, M24 like model governance, M25 like integration readiness, M26 like data-platform operations, M27 like hybrid-care review, M28 like rules governance, M29 like excellence-loop review, M30 like service-playbook readiness, M31 like specialty-pack review, M32 like supervision review, M33 like value-based contract review, M34 like developer-platform operations, and M35 like security-operations readiness.

Do not design live tenant creation, auth enforcement, RTLS ingestion, patient messaging, asset assignment, analytics computation, AI execution, model approval, integration calls, database queries, telehealth sessions, rule publishing, training assignment, service-playbook activation, specialty-pack deployment, supervision sign-off, payer report submission, API-key creation, incident execution, APIs, persistence, audit writes, workflow routing, writeback, clinical actions, billing/coding/claim actions, medical-necessity decisions, infection-control automation, or production readiness.

## Remaining Module M07-Depth Prompt Addendum

Update the remaining module screens to match the depth of the M07 product slice. Each of the 19 remaining module groups should feel like a distinct AURA ClinicOS product area with its own product hero, synthetic packet selector, users/personas, readiness domains, route-to-route stage flow, readiness score breakdown, route-specific workbench content, selected packet detail, disabled action rail, and collapsed source-trace drawer.

Design these as high-fidelity synthetic review surfaces, not generic source-trace shells:

- M00 Admin Studio: tenant setup, feature flags, rule packs, configuration diff, environment readiness.
- M01 Trust: role builder, Entra mapping, access review, break-glass, consent/ROI.
- M02 Flow RTLS: simulated clinic map, anchor health, confidence timeline, asset proximity, simulation.
- M18 Patient Concierge: inbox, campaign draft, forms, wait-time, financial-message review.
- M20 AssetOps: asset command, supply par, EVS turnover, cleaning status, inventory timeline.
- M22 Intelligence: executive dashboard, quality/revenue/outcomes, equity, forecast, metric drilldown.
- M23 Copilot: draft-only copilot, agent inspection, prompt registry, tool approval, RAG source review.
- M24 Govern: AI governance, model registry, bias/drift, human override, regulatory boundary.
- M25 Integrate: integration hub, FHIR mapping, HL7, X12, RTLS adapter.
- M26 Data: data cloud, knowledge graph, search/vector, retention, data quality.
- M27 VirtualCare: hybrid care, telehealth, RPM/RTM signals, escalation, device onboarding.
- M28 Rules Studio: rules, standing orders, payer rules, stop logic, simulation.
- M29 Excellence: excellence loop, defect log, training, RCA, improvement experiments.
- M30 Primary Care Service Playbook: playbook home, AWV/IPPE, TCM, chronic follow-up, procedure/vaccine/lab guardrails.
- M31 Specialty Pack: catalog, workflow composer, UI preview, metric/RCM mapper, deployment simulator.
- M32 Supervision: assignment, chart review, medical director oversight, credentialing, scope policy.
- M33 Value-Based Contract: contract cockpit, Stars/HEDIS, risk review, attribution, incentives.
- M34 Developer Platform: developer portal, SDK explorer, environment console, sandbox seeder, build harness.
- M35 Security Operations: SOC, incident response, downtime, continuity runbook, recovery drill.

Use only synthetic labels and disabled states. Do not design live execution, persistence, integration, AI output, identity enforcement, security action execution, clinical action, billing action, claim action, medical-necessity decision, infection-control automation, or production readiness.

## M11 RevCycle Full Module Prompt Addendum

Refine M11 RevCycle as a full product UI module connected to the clinic-day workflow. Treat it as a revenue-readiness workbench for staff review before the visit, not as live revenue-cycle execution.

Routes:

- `/app/m11/revenue-readiness-board`
- `/app/m11/estimate-gfe-workbench`
- `/app/m11/patient-responsibility-panel`
- `/app/m11/payment-plan-assistant`
- `/app/m11/financial-assistance-router`

Use synthetic revenue rows only:

- `Synthetic Patient A`, AWV plus preventive readiness, readiness yellow, estimate review.
- `Synthetic Patient B`, TCM readiness, readiness red, payer exception watch.
- `Synthetic Patient C`, RPM review and chronic follow-up, readiness green, ready for review.
- `Synthetic Patient D`, urgent same-day review, readiness black, human decision needed.

Each route should include an AURA product shell, route tabs, compact clinic-day rail, revenue metrics, green/yellow/red/black readiness distribution, synthetic revenue cards, selected revenue drawer, route-specific workbench content, PHI-safe state pack, disabled action rail, local synthetic action log, and collapsed developer trace drawer.

Visual goals:

- Make it feel like a practical front-office/revenue readiness surface, not a billing system and not a debug shell.
- Show eligibility, benefits, estimate/GFE, patient responsibility, assistance, notice, owner, due window, source status, and audit reference labels.
- Keep the patient-responsibility panel calm, respectful, and assistance-forward.
- Keep all high-risk actions visibly disabled.

Do not design live payer calls, eligibility decisions, benefit verification, estimate generation, GFE generation, payment collection, payment plans, assistance routing, payer notice decisions, charge/code/claim finalization, collections pressure, care denial, persistence, audit writes, workflow routing, EHR/PM writeback, patient messaging, AI, clinical decisions, billing actions, claim actions, or production readiness.

## M12 Auth Full Module Prompt Addendum

Refine M12 Auth as a full product UI module connected to PreVisit and RevCycle. Treat it as a payer/auth-readiness workbench for staff review before the visit, not as live authorization, referral, payer, or medical-necessity execution.

Routes:

- `/app/m12/payer-rules-library`
- `/app/m12/authorization-workbench`
- `/app/m12/referral-tracker`
- `/app/m12/medical-necessity-checker`
- `/app/m12/denial-prevention-queue`

Use synthetic Auth rows only:

- `Synthetic Patient A`, AWV plus preventive readiness, readiness yellow, auth review.
- `Synthetic Patient B`, TCM readiness, readiness red, referral watch.
- `Synthetic Patient C`, RPM review and chronic follow-up, readiness green, ready for review.
- `Synthetic Patient D`, urgent same-day review, readiness black, human decision needed.

Each route should include an AURA product shell, route tabs, compact clinic-day rail, Auth metrics, green/yellow/red/black readiness distribution, synthetic Auth cards, selected Auth drawer, route-specific workbench content, PHI-safe state pack, disabled action rail, local synthetic action log, and collapsed developer trace drawer.

Visual goals:

- Make it feel like a practical payer/auth readiness surface, not a payer portal, claim engine, or debug shell.
- Show payer-rule source status, authorization readiness, referral status, medical-necessity human-review boundary, denial-prevention watch label, owner, due window, source status, and audit reference labels.
- Keep medical-necessity and denial-prevention panels clearly human-review and non-executable.
- Keep all high-risk actions visibly disabled.

Do not design live payer-rule evaluation, authorization submission, payer decision ingestion, referral routing, medical-necessity checking, medical-necessity determination, denial rule updates, denial decisioning, claim submission, appeal execution, payer calls, care denial, persistence, audit writes, workflow routing, EHR/PM writeback, patient messaging, AI, clinical decisions, billing actions, claim actions, infection-control actions, or production readiness.

## M13 QualityGuard Full Module Prompt Addendum

Refine M13 QualityGuard as a full product UI module connected to PreVisit, RevCycle, Auth, Work, and the Readiness Graph. Treat it as a quality-readiness workbench for staff and NP review before the visit, not as live measure evaluation, gap closure, exclusion recording, outreach, or reporting.

Routes:

- `/app/m13/qualityguard-registry`
- `/app/m13/care-gap-workbench`
- `/app/m13/measure-definition-studio`
- `/app/m13/structured-exclusion-panel`
- `/app/m13/outcome-trend-explorer`

Use synthetic QualityGuard rows only:

- `Synthetic Patient A`, AWV plus preventive readiness, readiness yellow, gap review.
- `Synthetic Patient B`, TCM readiness, readiness red, source review.
- `Synthetic Patient C`, RPM review and chronic follow-up, readiness green, ready for review.
- `Synthetic Patient D`, urgent same-day review, readiness black, human decision needed.

Each route should include an AURA product shell, route tabs, compact clinic-day rail, QualityGuard metrics, green/yellow/red/black readiness distribution, synthetic quality cards, selected quality drawer, route-specific workbench content, PHI-safe state pack, disabled action rail, local synthetic action log, and collapsed developer trace drawer.

Visual goals:

- Make it feel like a practical quality-readiness surface, not a measure engine, reporting system, or debug shell.
- Show measure context, care-gap review, exclusion placeholder, outcome trend source, owner, due window, source status, and audit reference labels.
- Keep care-gap, measure, exclusion, and trend panels clearly human-review and non-executable.
- Keep all high-risk actions visibly disabled.

Do not design live HEDIS/STARS evaluation, measure execution, care-gap classification, care-gap closure, exclusion recording, declination recording, measure publishing, quality score calculation, registry export, quality report submission, outreach, standing-order detection, clinical appropriateness determination, persistence, audit writes, workflow routing, EHR/PM writeback, patient messaging, AI, clinical decisions, billing actions, claim actions, infection-control actions, or production readiness.

## M15 CareOps Full Module Prompt Addendum

Refine M15 CareOps as a full product UI module connected to PreVisit, RevCycle, Auth, QualityGuard, Work, and the Readiness Graph. Treat it as a care-management readiness workbench for staff and NP review before, during, and after clinic-day preparation, not as live enrollment, outreach, care-plan approval, monthly activity tracking, or billing readiness execution.

Routes:

- `/app/m15/careops-eligibility-registry`
- `/app/m15/tcm-command-flow`
- `/app/m15/ccm-apcm-enrollment-panel`
- `/app/m15/rpm-device-board`
- `/app/m15/care-plan-builder`

Use synthetic CareOps rows only:

- `Synthetic Patient A`, AWV / APCM / quality-gap support, readiness yellow, program review.
- `Synthetic Patient B`, TCM / records / follow-up timing, readiness red, transition review.
- `Synthetic Patient C`, RPM / chronic follow-up support, readiness green, device review.
- `Synthetic Patient D`, same-day / care-plan draft review, readiness black, human decision needed.

Each route should include an AURA product shell, route tabs, compact clinic-day rail, CareOps metrics, green/yellow/red/black readiness distribution, synthetic CareOps cards, selected CareOps drawer, route-specific workbench content, PHI-safe state pack, disabled action rail, local synthetic action log, and collapsed developer trace drawer.

Visual goals:

- Make it feel like a practical care-management readiness surface, not an enrollment engine, outreach system, billing timer, or debug shell.
- Show program opportunity, consent readiness, draft care-plan, monthly activity boundary, duplicate billing review, owner, due window, source status, and audit reference labels.
- Keep opportunity, TCM, enrollment, RPM, and care-plan panels clearly human-review and non-executable.
- Keep all high-risk actions visibly disabled.

Do not design live eligibility detection, payer coverage determination, program activation, enrollment, consent capture, care-plan creation, care-plan approval, monthly service-period opening, monthly activity tracking, time threshold tracking, billing readiness calculation, duplicate billing clearance, TCM workflow start, RPM device assignment, care-management task routing, patient outreach, persistence, audit writes, workflow routing, EHR/PM writeback, patient messaging, AI, clinical decisions, billing actions, claim actions, infection-control actions, or production readiness.

## M21 Charge Integrity Full Module Prompt Addendum

Refine M21 Charge Integrity as a full product UI module connected to RevCycle, Auth, CareOps, Work, and the Readiness Graph. Treat it as a charge-integrity review workbench for staff and human reviewers, not as live billing, coding, claim, denial, medical-necessity, or risk-adjustment execution.

Routes:

- `/app/m21/claimguard-prebill-board`
- `/app/m21/charge-candidate-queue`
- `/app/m21/documentation-gap-panel`
- `/app/m21/risk-adjustment-evidence-viewer`
- `/app/m21/denial-learning-console`

Use synthetic Charge Integrity rows only:

- `Synthetic Patient A`, ClaimGuard prebill review, readiness yellow, prebill review.
- `Synthetic Patient B`, charge candidate staff review, readiness green, candidate review.
- `Synthetic Patient C`, risk evidence review, readiness red, risk evidence review.
- `Synthetic Patient D`, denial learning human review, readiness black, human decision needed.

Each route should include an AURA product shell, route tabs, compact clinic-day rail, Charge Integrity metrics, green/yellow/red/black readiness distribution, synthetic Charge Integrity cards, selected review drawer, route-specific workbench content, PHI-safe state pack, disabled action rail, local synthetic action log, and collapsed developer trace drawer.

Visual goals:

- Make it feel like a practical revenue-integrity review surface, not a claim engine, coding engine, payer portal, or debug shell.
- Show charge candidate source labels, documentation support, coding review boundaries, medical-necessity boundaries, risk-evidence source labels, denial-learning review labels, payer submission boundaries, owner, due window, source status, and audit reference labels.
- Keep prebill, candidate, documentation, risk evidence, and denial-learning panels clearly human-review and non-executable.
- Keep all high-risk actions visibly disabled.

Do not design live claim-readiness scoring, charge creation, documentation hold creation, coding review completion, medical-necessity determination, risk adjustment, denial root-cause logging, rule mutation, appeal submission, claim submission, payer submission, payer calls, collections pressure, care denial, persistence, audit writes, workflow routing, EHR/PM writeback, patient messaging, AI, clinical decisions, billing actions, coding actions, claim actions, infection-control actions, or production readiness.

## M33 Value Studio Full Module Prompt Addendum

Refine M33 Value Studio as a full product UI module connected to RevCycle, Auth, QualityGuard, CareOps, Charge Integrity, Work, and the Readiness Graph. Treat it as a value-based contract review workbench for staff and leadership, not as live payer reporting, risk adjustment, quality publication, attribution mutation, or incentive execution.

Routes:

- `/app/m33/value-based-contract-cockpit`
- `/app/m33/stars-and-hedis-performance-studio`
- `/app/m33/risk-adjustment-review-board`
- `/app/m33/payer-attribution-explorer`
- `/app/m33/incentive-opportunity-modeler`

Use synthetic Value Studio rows only:

- `Synthetic Patient A`, value-based contract cockpit review, readiness yellow, contract review.
- `Synthetic Patient B`, Stars HEDIS performance review, readiness green, quality performance review.
- `Synthetic Patient C`, risk adjustment review, readiness red, risk review.
- `Synthetic Patient D`, attribution and incentive decision review, readiness black, human decision needed.

Each route should include an AURA product shell, route tabs, compact clinic-day rail, product user/readiness-domain chips, Value Studio metrics, green/yellow/red/black readiness distribution, synthetic Value Studio cards, selected review drawer, synthetic full-module route-to-route review, synthetic readiness dissection, route-specific workbench content, PHI-safe state pack, disabled action rail, local synthetic action log, and collapsed developer trace drawer.

Visual goals:

- Make it feel like a practical value-based operations surface, not a payer reporting engine, risk adjustment engine, analytics warehouse, or debug shell.
- Show contract performance labels, Stars/HEDIS labels, quality gap boundaries, risk evidence boundaries, attribution source labels, incentive opportunity labels, payer reporting boundaries, owner, due window, source status, and audit reference labels.
- Keep contract, Stars/HEDIS, risk, attribution, and incentive panels clearly human-review and non-executable.
- Keep all high-risk actions visibly disabled.

Do not design live contract import, contract performance calculation, payer performance calculation, Stars/HEDIS evaluation, measure publication, quality gap closure, quality score calculation, risk adjustment action, risk adjustment finalization, diagnosis conclusion, attribution update, roster import, payer call, payer export, payer submission, incentive modeling, incentive determination, incentive approval, analytics computation, persistence, audit writes, workflow routing, EHR/PM writeback, patient messaging, AI, clinical decisions, billing actions, coding actions, claim actions, infection-control actions, or production readiness.

## M19 Command Center Full Module Prompt Addendum

Refine M19 Command Center as a full product UI module connected to PreVisit, FrontDesk, Rooming, InfectionShield, Work, and the Readiness Graph. Treat it as a clinic-day operations command surface for flow, rooming pressure, staffing pressure, bottlenecks, and governed autopilot review, not as live optimization, RTLS, workflow routing, messaging, or intervention execution.

Routes:

- `/app/m19/flow-command-center`
- `/app/m19/dynamic-sequence-optimizer`
- `/app/m19/staff-load-map`
- `/app/m19/bottleneck-root-cause-card`
- `/app/m19/autopilot-recommendation-queue`

Use synthetic Command Center rows only:

- `Synthetic Patient A`, flow command center review, readiness yellow, flow watch.
- `Synthetic Patient B`, dynamic sequence review, readiness green, sequence review.
- `Synthetic Patient C`, staff load and bottleneck review, readiness red, bottleneck review.
- `Synthetic Patient D`, autopilot governance review, readiness black, human decision needed.

Each route should include an AURA product shell, route tabs, compact clinic-day rail, product user/readiness-domain chips, Command Center metrics, green/yellow/red/black readiness distribution, synthetic Command Center cards, selected clinic-flow drawer, synthetic full-module route-to-route review, synthetic readiness dissection, route-specific workbench content, PHI-safe state pack, disabled action rail, local synthetic action log, and collapsed developer trace drawer.

Visual goals:

- Make it feel like a practical clinic-day operations command surface, not a live optimizer, RTLS viewer, autopilot engine, or debug shell.
- Show schedule pressure labels, room-state labels, staff-load labels, NP pod labels, MA pod labels, bottleneck labels, intervention boundary labels, autopilot governance labels, owner, due window, source status, and audit reference labels.
- Keep flow, sequence, staff-load, bottleneck, and autopilot panels clearly human-review and non-executable.
- Keep all high-risk actions visibly disabled.

Do not design live RTLS ingestion, staff-location tracking, room-location tracking, delay prediction, wait-time calculation, optimization recommendation, intervention approval, sequence change, schedule mutation, staff rebalance, room assignment, telehealth conversion, wait-time messaging, bottleneck root-cause computation, incident opening, defect creation, autopilot execution, rollback activation, telemetry, persistence, audit writes, event emission, workflow routing, EHR/PM writeback, patient messaging, AI, clinical decisions, billing actions, coding actions, claim actions, infection-control room release, or production readiness.

## M14 InfectionShield Full Module Prompt Addendum

Refine M14 InfectionShield as a full product UI module connected to PreVisit, Rooming, Command Center, Work, and the Readiness Graph. Treat it as an infection-control readiness review surface, not as live screening, room release, cleaning verification, RTLS, exposure reconstruction, or workflow execution.

Routes:

- `/app/m14/infectionshield-room-board`
- `/app/m14/ppe-readiness-panel`
- `/app/m14/cleaning-task-board`
- `/app/m14/exposure-reconstruction-graph`
- `/app/m14/equipment-contamination-queue`

Use synthetic InfectionShield rows only:

- `Synthetic Patient A`, AWV readiness visit, readiness yellow, room safety review.
- `Synthetic Patient B`, TCM readiness visit, readiness green, ready for safety review.
- `Synthetic Patient C`, RPM review visit, readiness red, PPE review.
- `Synthetic Patient D`, urgent same-day visit, readiness black, human decision needed.

Each route should include an AURA product shell, route tabs, compact clinic-day rail, product user/readiness-domain chips, InfectionShield metrics, green/yellow/red/black readiness distribution, synthetic InfectionShield safety cards, selected safety drawer, synthetic full-module route-to-route review, synthetic readiness dissection, route-specific workbench content, PHI-safe state pack, disabled action rail, local synthetic action log, and collapsed developer trace drawer.

Visual goals:

- Make it feel like a practical infection-control readiness surface, not a live infection-control engine, RTLS viewer, exposure investigation tool, or debug shell.
- Show room safety labels, PPE readiness labels, cleaning/contact-time labels, equipment clean-state labels, exposure review labels, infection/rooming caveats, owner, due window, source status, and audit reference labels.
- Keep room, PPE, cleaning, exposure, and equipment panels clearly human-review and non-executable.
- Keep all high-risk actions visibly disabled.

Do not design live infection-risk screening, direct-rooming decisioning, room assignment, room release, cleaning task creation, clean-state verification, contact-time timers, PPE confirmation, PPE inventory updates, equipment cleaning records, exposure reconstruction, exposure-window calculation, staff-location analytics, patient arrival instructions, infection-control policy override, persistence, audit writes, event emission, workflow routing, RTLS ingestion, EHR/PM writeback, patient messaging, AI, clinical decisions, billing actions, coding actions, claim actions, or production readiness.

## M02 Flow RTLS Full Module Prompt Addendum

Refine M02 Flow RTLS as a full product UI module connected to PreVisit, Rooming, InfectionShield, Command Center, Work, and the Readiness Graph. Treat it as a clinic digital twin and location-confidence review surface, not as live RTLS ingestion, staff tracking, room assignment, optimizer execution, or event replay.

Routes:

- `/app/m02/live-clinic-map`
- `/app/m02/rtls-anchor-health-board`
- `/app/m02/location-confidence-timeline`
- `/app/m02/asset-proximity-view`
- `/app/m02/rtls-simulation-console`

Use synthetic Flow RTLS rows only:

- `Synthetic Patient A`, AWV readiness visit, readiness yellow, confidence review.
- `Synthetic Patient B`, TCM readiness visit, readiness green, ready for map review.
- `Synthetic Patient C`, RPM review visit, readiness red, asset review.
- `Synthetic Patient D`, urgent same-day visit, readiness black, human decision needed.

Each route should include an AURA product shell, route tabs, compact clinic-day rail, product user/readiness-domain chips, Flow RTLS metrics, green/yellow/red/black readiness distribution, synthetic Flow RTLS cards, selected flow drawer, synthetic full-module route-to-route review, synthetic readiness dissection, route-specific workbench content, PHI-safe state pack, disabled action rail, local synthetic action log, and collapsed developer trace drawer.

Visual goals:

- Make it feel like a practical clinic digital twin review surface, not a live RTLS monitor, staff tracking tool, optimizer, event replay console, or debug shell.
- Show zone labels, map source labels, anchor health labels, confidence labels, asset proximity labels, room-state labels, dwell labels, mock-adapter boundary labels, owner, due window, source status, and audit reference labels.
- Keep map, anchor, confidence, asset, and simulation panels clearly human-review and non-executable.
- Keep all high-risk actions visibly disabled.

Do not design live RTLS ingestion, vendor RTLS adapter calls, Azure IoT Hub calls, edge gateway reads, event buffering or replay, generated pings, ping normalization, semantic-location computation, room-state computation, asset-state computation, dwell calculation, flow-signal computation, location event publication, live device reads, patient tracking, individual staff lookup, staff productivity scoring, room assignment, optimizer room assignment, InfectionShield override, persistence, audit writes, event emission, workflow routing, EHR/PM writeback, patient messaging, AI, clinical decisions, billing actions, coding actions, claim actions, infection-control room release, or production readiness.
## M20 AssetOps Figma Addendum

Add M20 AURA AssetOps as a product-first synthetic module in the clinic-day operations cockpit. Design it as a room, equipment, supply, EVS, maintenance, and inventory readiness surface, not as a source-trace shell.

Routes:
- `/app/m20/asset-command-board`
- `/app/m20/supply-par-level-panel`
- `/app/m20/evs-turnover-queue`
- `/app/m20/equipment-cleaning-status`
- `/app/m20/inventory-event-timeline`

Required product objects:
- synthetic patient visit cards;
- room capability labels;
- equipment availability labels;
- supply and vaccine readiness labels;
- EVS turnover labels;
- cleaning status labels;
- maintenance and calibration labels;
- inventory event timeline labels;
- charge-evidence review labels as display-only context;
- green/yellow/red/black readiness badges;
- owner and due-window labels;
- disabled AssetOps action rail;
- collapsed source trace drawer.

Example synthetic values:
- `Synthetic Patient A`
- `AWV readiness visit`
- `MA Pod 1`
- `Inventory Manager`
- `ECG cart availability label`
- `par level near threshold label`
- `cleaning source linked label`
- `maintenance block label`
- `auditRef: not_persisted`

Do not design executable assignment, room release, EVS routing, cleaning verification, maintenance creation, inventory mutation, charge finalization, event publication, audit persistence, writeback, AI, or infection-control release behavior. These may appear only as disabled or review-only labels.

## M35 Resilience Figma Addendum

Add M35 AURA Resilience / Security Operations as a product-first synthetic module in the clinic-day operations cockpit. Design it as a security operations, incident response, downtime, continuity, backup/restore, vulnerability, secret, and audit-evidence review surface, not as a source-trace shell.

Routes:
- `/app/m35/security-operations-center`
- `/app/m35/incident-response-console`
- `/app/m35/downtime-command-board`
- `/app/m35/business-continuity-runbook-viewer`
- `/app/m35/recovery-drill-simulator`

Required product objects:
- synthetic resilience review cards;
- system health labels;
- incident triage labels;
- downtime playbook labels;
- manual-mode readiness labels;
- backup and restore-test labels;
- vulnerability response labels;
- secret rotation labels;
- audit evidence labels;
- recovery drill labels;
- green/yellow/red/black readiness badges;
- owner and due-window labels;
- disabled Security Operations action rail;
- collapsed source trace drawer.

Example synthetic values:
- `Synthetic Patient A`
- `Clinic-day resilience review`
- `Security Lead`
- `Continuity Lead`
- `system health source label`
- `downtime playbook ready label`
- `restore test evidence label`
- `secret rotation review label`
- `auditRef: not_persisted`

Do not design executable incident creation, downtime activation, backup, restore, recovery drill, vulnerability routing, secret rotation, audit export, support ticket, SIEM call, Azure Monitor call, Key Vault call, event publication, audit persistence, workflow routing, writeback, AI, or downtime safety override behavior. These may appear only as disabled or review-only labels.

## M18 Patient Concierge Figma Addendum

Add M18 AURA Patient Concierge as a product-first synthetic module in the clinic-day operations cockpit. Design it as a patient engagement, SMS/web draft, digital form, wayfinding/wait-time, preference, access-barrier, and financial-message safety review surface, not as a source-trace shell.

Routes:
- `/app/m18/patient-concierge-inbox`
- `/app/m18/sms-web-campaign-builder`
- `/app/m18/digital-forms-portal`
- `/app/m18/wayfinding-wait-time-board`
- `/app/m18/patient-financial-message-console`

Required product objects:
- synthetic patient engagement review cards;
- inbox and reply-review labels;
- SMS/web campaign draft labels;
- digital form readiness labels;
- wait-board and wayfinding labels;
- preference and digital access barrier labels;
- financial-message safety labels;
- green/yellow/red/black readiness badges;
- owner and due-window labels;
- disabled Patient Concierge action rail;
- collapsed source trace drawer.

Example synthetic values:
- `Synthetic Patient A`
- `AWV readiness outreach review`
- `Front Desk Lead`
- `Concierge Coordinator`
- `HRA form review label`
- `digital access barrier review label`
- `financial message human review required label`
- `auditRef: not_persisted`

Do not design executable patient message sending, reply processing, campaign launch, form completion, wait update, financial message, portal call, payment call, payer call, event publication, audit persistence, workflow routing, writeback, AI-generated content, collections pressure, clinical decisions, billing decisions, coding actions, claim actions, or product runtime behavior. These may appear only as disabled or review-only labels.

## M27 Hybrid Care Figma Addendum

Add M27 AURA Hybrid Care / VirtualCare as a product-first synthetic module in the clinic-day operations cockpit. Design it as a hybrid-care, telehealth, RPM/RTM, remote escalation, and device onboarding review surface, not as a source-trace shell.

Routes:
- `/app/m27/hybrid-care-board`
- `/app/m27/telehealth-queue`
- `/app/m27/rpm-rtm-signal-monitor`
- `/app/m27/remote-escalation-panel`
- `/app/m27/device-onboarding-workflow`

Required product objects:
- synthetic VirtualCare review cards;
- hybrid modality labels;
- telehealth precheck labels;
- virtual rooming labels;
- RPM/RTM signal source labels;
- remote escalation safety labels;
- device onboarding evidence labels;
- patient instruction boundary labels;
- green/yellow/red/black readiness badges;
- owner and due-window labels;
- disabled VirtualCare action rail;
- collapsed source trace drawer.

Example synthetic values:
- `Synthetic Patient A`
- `Telehealth readiness review`
- `Virtual Care Coordinator`
- `RPM Coordinator`
- `virtual visit readiness label`
- `remote reading source stale label`
- `remote escalation human review required label`
- `auditRef: not_persisted`

Do not design executable telehealth launch, video session start, virtual rooming completion, remote reading ingestion, threshold evaluation, alert creation, device enrollment, device assignment, device platform calls, patient instructions, patient messaging, escalation routing, modality changes, care-program activation, event publication, audit persistence, workflow routing, writeback, AI, clinical decisions, billing decisions, coding actions, claim actions, or product runtime behavior. These may appear only as disabled or review-only labels.

## M09 Records Figma Prompt Addendum

Add a full AURA Records module to the ClinicOS design system. Design five screens: Records Retrieval Workbench, ADT Event Feed, Outside Document Summarizer, Missing Data Queue, and Source Provenance Viewer. Use synthetic source-review cards for `Synthetic Patient A-D`; show readiness colors, source labels, owners, due windows, missing-data labels, ADT freshness labels, document index labels, diagnostic source labels, provenance confidence labels, and NP handoff evidence labels. Keep source traceability in a developer drawer and show all external retrieval, ADT, summary, missing-task, provenance validation, writeback, AI, and workflow actions as disabled/non-executable.

## M10 Medication Sentinel Figma Prompt Addendum

Add a full AURA Medication Sentinel module to the ClinicOS design system. Design five screens: Medication Review Workbench, Fill History Timeline, Formulary Barrier Queue, PDMP Workflow Tracker, and Refill Synchronization Panel. Use synthetic medication-review cards for `Synthetic Patient A-D`; show readiness colors, source labels, owners, due windows, fill-history labels, adherence display labels, formulary barrier labels, PDMP workflow boundary labels, refill readiness labels, pharmacy task labels, and NP review labels. Do not use medication names, dose values, sig text, or clinical free text. Keep source traceability in a developer drawer and show all reconciliation, discrepancy, adherence-risk, formulary, PDMP, refill, pharmacy, order, writeback, AI, and workflow actions as disabled/non-executable.

## M05 Panel Figma Prompt Addendum

Add a full AURA Panel module to the ClinicOS design system. Design five screens: Panel Risk Registry, Outreach Campaign Builder, Recall Gap Board, No-Show Risk Segmenter, and Value-Based Opportunity Explorer. Use synthetic panel-review cards for `Synthetic Patient A-D`; show readiness colors, panel risk display labels, outreach candidate review labels, recall gap labels, no-show context labels, value-based opportunity labels, scheduling status labels, consent boundary labels, owners, due windows, and human-review labels.

Keep source traceability in a developer drawer. Show all panel risk scoring, outreach candidate creation, campaign launch, recall gap closure, no-show segmentation, patient scheduling, patient messaging, payer calls, workflow routing, writeback, AI, clinical, billing, and product-runtime actions as disabled/non-executable. Do not design real outreach content, contact details, risk model outputs, member identifiers, payer payloads, campaign payloads, scheduling payloads, clinical free text, billing free text, or PHI.

## M06 Access Figma Prompt Addendum

Add a full AURA Access module to the ClinicOS design system. Design five screens: Smart Schedule Board, Capacity Simulator, Visit Type Classifier, Slot Template Studio, and Provider/MA Continuity Map. Use synthetic access-review cards for `Synthetic Patient A-D`; show readiness colors, appointment request labels, schedule board labels, capacity pressure labels, visit type decision labels, slot template labels, provider/MA continuity labels, schedule risk labels, owners, due windows, and human-review labels.

Keep source traceability in a developer drawer. Show all visit-type classification, capacity simulation, schedule-risk scoring, slot reservation, appointment booking, template publishing, patient messaging, scheduling-system calls, workflow routing, writeback, AI, clinical, billing, and product-runtime actions as disabled/non-executable. Do not design real appointment IDs, scheduling payloads, patient-message content, contact details, source-system identifiers, AI model output, clinical free text, billing free text, or PHI.
## M22 AURA Intelligence Product UI Addendum

Design five M22 AURA Intelligence screens as a synthetic executive intelligence operating surface, not a static spec viewer:

Routes:
- `/app/m22/executive-intelligence-dashboard`
- `/app/m22/quality-revenue-outcomes-cockpit`
- `/app/m22/equity-stratification-explorer`
- `/app/m22/forecasting-studio`
- `/app/m22/metric-drilldown-workbench`

Required product objects:
- synthetic cohort cards such as `Synthetic Cohort A` through `Synthetic Cohort D`;
- readiness colors green/yellow/red/black;
- owner labels such as `Clinic Manager`, `Quality Analyst`, `Revenue Integrity`, `Compliance Lead`, and `Executive Leader`;
- lane labels such as `executive_review`, `metric_review`, `equity_review`, `forecasting_review`, `drilldown_review`, `intelligence_ready`, and `human_review_needed`;
- metric snapshot labels, quality trend labels, revenue trend labels, outcomes labels, equity stratification labels, forecast scenario labels, and metric drilldown labels;
- selected-cohort drawer with local evidence review;
- local synthetic action log;
- collapsed developer trace drawer.

Visual goal: an executive/operational cockpit that helps leaders see which synthetic intelligence surfaces are ready for review, which need source evidence, and which are blocked for human review. Use calm operational density, clear cards/tables, compact badges, and strong hierarchy. Keep all disabled runtime actions visibly non-executable but secondary to the product experience.

Forbidden design implications: do not show live analytics, real metric values, patient cohorts, PHI, warehouse refresh, AI-generated insights, forecast execution, dashboard export, audit persistence, workflow launch, or production-readiness claims.
## M23 AURA Copilot Product UI Addendum

Design five M23 AURA Copilot screens as a synthetic draft-only AI operations review surface, not a generated-answer product and not a static spec viewer:

Routes:
- `/app/m23/copilot-panel`
- `/app/m23/agent-run-inspector`
- `/app/m23/prompt-registry`
- `/app/m23/tool-approval-queue`
- `/app/m23/rag-source-viewer`

Required product objects:
- synthetic review cards such as `Synthetic Copilot Case A` through `Synthetic Copilot Case E`;
- readiness colors green/yellow/red/black;
- owner labels such as `Medical Director`, `Compliance Lead`, `AI Governance Reviewer`, `Security Reviewer`, `Source Librarian`, and `Human Reviewer`;
- lane labels such as `draft_review`, `run_trace_review`, `source_review`, `tool_review`, `rag_source_review`, `prompt_review`, `copilot_ready`, and `human_review_needed`;
- prompt template labels, source evidence labels, model policy labels, tool policy labels, human-review labels, safety-gate labels, and draft-placeholder labels;
- selected-case drawer with local evidence review;
- local synthetic action log;
- collapsed developer trace drawer.

Visual goal: a cautious, high-trust Copilot governance and review workspace. The UI should help reviewers see what is draft-only, what needs source or safety review, and which AI/runtime actions remain blocked. Use operational density, clear safety hierarchy, compact badges, disabled action rails, and strong traceability without making the main viewport feel like a spec dump.

Forbidden design implications: do not show generated answers, live prompts, source text chunks, model output, tool payloads, patient records, PHI, model calls, RAG retrieval, tool execution, prompt publication, output approval/rejection execution, audit persistence, workflow launch, or production-readiness claims.
## M24 AURA Govern Product UI Addendum

Design five M24 AURA Govern screens as a synthetic model governance and regulatory-boundary review workspace, not a compliance decision engine and not a static spec viewer:

Routes:
- `/app/m24/ai-governance-console`
- `/app/m24/model-registry`
- `/app/m24/bias-drift-monitor`
- `/app/m24/human-override-audit`
- `/app/m24/regulatory-boundary-board`

Required product objects:
- synthetic governance cards such as `Synthetic Model A` through `Synthetic Model F`;
- readiness colors green/yellow/red/black;
- owner labels such as `AI Governance Reviewer`, `Compliance Lead`, `Model Risk Reviewer`, `Medical Director`, `Legal Compliance Reviewer`, and `Governance Chair`;
- lane labels such as `governance_review`, `registry_review`, `bias_drift_review`, `override_audit_review`, `boundary_review`, `evidence_review`, `govern_ready`, and `human_review_needed`;
- model-card labels, risk assessment labels, bias/drift labels, evidence-pack labels, regulatory-boundary labels, AI incident labels, and human-review labels;
- selected-model drawer with local evidence review;
- local synthetic action log;
- collapsed developer trace drawer.

Visual goal: a cautious, high-trust governance review console. The UI should help reviewers see which synthetic model governance packages are ready for human review, which need source evidence, which are blocked for legal/compliance review, and which actions remain disabled. Use operational density, clear safety hierarchy, compact badges, disabled action rails, and strong traceability without making the main viewport feel like a spec dump.

Forbidden design implications: do not show model approvals, live AI outputs, real evaluation metrics, bias/drift calculations, incident records, evidence-pack generation, regulatory conclusions, legal conclusions, audit persistence, workflow launch, or production-readiness claims.

## M00 AURA Admin Studio Product UI Addendum

Design five M00 AURA Admin Studio screens as a synthetic configuration and tenant-readiness review workspace, not a tenant creation engine and not a static spec viewer:

Routes:
- `/app/m00/tenant-setup-wizard`
- `/app/m00/feature-flag-matrix`
- `/app/m00/rule-pack-publish-flow`
- `/app/m00/configuration-diff-viewer`
- `/app/m00/environment-readiness-board`

Required product objects:
- synthetic admin cards such as `Synthetic Admin Artifact A` through `Synthetic Admin Artifact F`;
- readiness colors green/yellow/red/black;
- owner labels such as `Platform Admin`, `Implementation Lead`, `Compliance Lead`, `IT Admin`, `Ops Director`, `Admin Reviewer`, and `Governance Chair`;
- lane labels such as `tenant_setup_review`, `feature_flag_review`, `rule_pack_review`, `config_diff_review`, `environment_readiness_review`, `admin_ready`, and `human_review_needed`;
- tenant setup labels, site labels, service-line labels, care-pod labels, feature-flag labels, configuration-profile labels, policy-version labels, role-bundle labels, and environment-readiness labels;
- selected-artifact drawer with local evidence review;
- local synthetic action log;
- collapsed developer trace drawer.

Visual goal: a commercial Admin Studio review console for implementation and governance teams. The UI should help reviewers see which setup artifacts are ready for human review, which need configuration or policy evidence, which are blocked for compliance review, and which actions remain disabled. Use operational density, compact badges, strong table/card hierarchy, and disabled action rails without making the main viewport feel like a spec dump.

Forbidden design implications: do not show tenant creation, site creation, service-line creation, care-pod creation, feature-flag mutation, configuration publishing, policy approval, role-bundle mutation, environment readiness mutation, identity-provider calls, cloud-service calls, audit persistence, workflow launch, RBAC/ABAC enforcement, or production-readiness claims.

## M01 AURA Trust Product UI Addendum

Design five M01 AURA Trust screens as a synthetic identity, access, consent, privacy, and audit review workspace, not an authentication engine and not a static spec viewer:

Routes:
- `/app/m01/role-builder`
- `/app/m01/entra-group-mapping`
- `/app/m01/access-review-queue`
- `/app/m01/break-glass-console`
- `/app/m01/consent-roi-viewer`

Required product objects:
- synthetic Trust cards such as `Synthetic Trust Context A` through `Synthetic Trust Context F`;
- readiness colors green/yellow/red/black;
- owner labels such as `Security Reviewer`, `Identity Admin`, `Privacy Officer`, `Medical Director`, `Compliance Lead`, and `Trust Reviewer`;
- lane labels such as `role_review`, `entra_mapping_review`, `access_review`, `break_glass_review`, `consent_roi_review`, `trust_ready`, and `human_review_needed`;
- role labels, permission labels, Entra mapping labels, attribute-policy labels, access-review labels, consent labels, caregiver-access labels, break-glass labels, and audit-metadata labels;
- selected-context drawer with local evidence review;
- local synthetic action log;
- collapsed developer trace drawer.

Visual goal: a high-trust identity and privacy review console. The UI should help reviewers see which synthetic Trust packages are ready for human review, which need identity/access/consent evidence, which are blocked for compliance review, and which actions remain disabled. Use operational density, clear privacy hierarchy, compact badges, disabled action rails, and strong traceability without making the main viewport feel like a spec dump.

Forbidden design implications: do not show real authentication, access approval, access denial execution, RBAC/ABAC evaluation, consent evaluation, caregiver access grants, break-glass session opening, Entra calls, identity-provider payloads, consent payloads, audit payloads, audit persistence, workflow launch, patient messaging, or production-readiness claims.

## M25 AURA Integrate Product UI Addendum

Design five M25 AURA Integrate screens as a synthetic integration operations review workspace, not integration middleware and not a static spec viewer:

Routes:
- `/app/m25/integration-hub`
- `/app/m25/fhir-mapping-viewer`
- `/app/m25/hl7-v2-feed-monitor`
- `/app/m25/x12-transaction-dashboard`
- `/app/m25/rtls-adapter-console`

Required product objects:
- synthetic integration package cards such as `Synthetic Integration Package A` through `Synthetic Integration Package F`;
- readiness colors green/yellow/red/black;
- owner labels such as `Integration Lead`, `FHIR Mapper`, `Interface Analyst`, `Payer Integration Analyst`, `RTLS Integration Reviewer`, and `Integration Reviewer`;
- lane labels such as `integration_review`, `fhir_mapping_review`, `hl7_feed_review`, `x12_review`, `rtls_adapter_review`, `integrate_ready`, and `human_review_needed`;
- connection metadata labels, adapter labels, mapping-profile labels, FHIR labels, HL7 labels, X12 labels, RTLS labels, webhook labels, sync-job labels, dead-letter labels, and integration-error labels;
- selected-package drawer with local evidence review;
- local synthetic action log;
- collapsed developer trace drawer.

Visual goal: a high-trust integration review console for interface, FHIR, payer, and RTLS teams. The UI should help reviewers see which synthetic integration packages are ready for human review, which need mapping or adapter evidence, which are blocked for credential/runtime review, and which actions remain disabled. Use operational density, clear safety hierarchy, compact badges, disabled action rails, and strong traceability without making the main viewport feel like a spec dump.

Forbidden design implications: do not show FHIR API calls, HL7 message processing, X12 transaction processing, RTLS adapter calls, credentials, payload values, coordinates, external identifiers, dead-letter replay, EHR writeback, webhook mutation, sync execution, audit persistence, workflow launch, payer calls, clearinghouse calls, or production-readiness claims.

## M26 AURA Data Product UI Addendum

Design five M26 AURA Data screens as a synthetic Data Cloud governance and platform review workspace, not a database console and not a static spec viewer:

Routes:
- `/app/m26/data-cloud-console`
- `/app/m26/knowledge-graph-explorer`
- `/app/m26/search-vector-admin`
- `/app/m26/retention-policy-board`
- `/app/m26/data-quality-monitor`

Required product objects:
- synthetic Data package cards such as `Synthetic Data Package A` through `Synthetic Data Package F`;
- readiness colors green/yellow/red/black;
- owner labels such as `Data Platform Lead`, `Knowledge Graph Reviewer`, `Search Platform Reviewer`, `Retention Reviewer`, `Data Quality Reviewer`, and `Data Reviewer`;
- lane labels such as `data_cloud_review`, `graph_review`, `search_vector_review`, `retention_review`, `quality_review`, `data_ready`, and `human_review_needed`;
- canonical entity labels, graph node labels, graph edge labels, event-envelope labels, lineage labels, retention-policy labels, search-index labels, vector labels, warehouse labels, and data-quality labels;
- selected-package drawer with local evidence review;
- local synthetic action log;
- collapsed developer trace drawer.

Visual goal: a high-trust Data Cloud review console for data platform, graph, search, retention, and privacy teams. The UI should help reviewers see which synthetic Data packages are ready for human review, which need graph/search/retention evidence, which are blocked for governance review, and which actions remain disabled. Use operational density, clear safety hierarchy, compact badges, disabled action rails, and strong traceability without making the main viewport feel like a spec dump.

Forbidden design implications: do not show database records, warehouse rows, vector payloads, embeddings, source text, graph mutation, search-index updates, retention execution, data-quality job execution, lineage writes, audit persistence, workflow launch, external integration calls, or production-readiness claims.

## M28 AURA Rules Studio Product UI Addendum

Design five M28 AURA Rules Studio screens as a synthetic rules governance and review workspace, not a rule execution engine and not a static spec viewer:

Routes:
- `/app/m28/rules-studio`
- `/app/m28/standing-order-builder`
- `/app/m28/payer-rule-editor`
- `/app/m28/stop-logic-matrix`
- `/app/m28/simulation-test-harness`

Required product objects:
- synthetic Rules package cards such as `Synthetic Rules Package A` through `Synthetic Rules Package F`;
- readiness colors green/yellow/red/black;
- owner labels such as `Rules Lead`, `Standing Order Reviewer`, `Payer Rule Reviewer`, `Safety Reviewer`, `Simulation Reviewer`, and `Rules Reviewer`;
- lane labels such as `rules_review`, `standing_order_review`, `payer_rule_review`, `stop_logic_review`, `simulation_review`, `rules_ready`, and `human_review_needed`;
- rule-set labels, condition labels, action labels, standing-order labels, payer-rule labels, stop-logic labels, simulation labels, approval labels, rollback labels, and decision-trace labels;
- selected-package drawer with local evidence review;
- local synthetic action log;
- collapsed developer trace drawer.

Visual goal: a high-trust rules governance review console for operations, payer, clinical governance, and safety reviewers. The UI should help reviewers see which synthetic rules packages are ready for human review, which need standing-order, payer-rule, stop-logic, or simulation evidence, which are blocked for safety review, and which actions remain disabled. Use operational density, clear safety hierarchy, compact badges, disabled action rails, and strong traceability without making the main viewport feel like a spec dump.

Forbidden design implications: do not show rule execution, simulation results, approval execution, rule activation, rollback execution, policy enforcement, standing-order activation, payer-rule evaluation, medical-necessity decisions, clinical orders, payer payloads, rule payloads, audit persistence, workflow launch, or production-readiness claims.

## M29 AURA Excellence Product UI Addendum

Design five M29 AURA Excellence screens as a synthetic Excellence Loop operating review workspace, not a defect workflow engine and not a static spec viewer:

Routes:
- `/app/m29/excellence-loop-board`
- `/app/m29/defect-log`
- `/app/m29/training-assignment-tracker`
- `/app/m29/root-cause-analysis-canvas`
- `/app/m29/improvement-experiment-tracker`

Required product objects:
- synthetic Excellence package cards such as `Synthetic Excellence Package A` through `Synthetic Excellence Package F`;
- readiness colors green/yellow/red/black;
- owner labels such as `Excellence Lead`, `Defect Reviewer`, `Training Reviewer`, `RCA Reviewer`, `Improvement Reviewer`, and `Excellence Reviewer`;
- lane labels such as `excellence_loop_review`, `defect_review`, `training_review`, `rca_review`, `experiment_review`, `excellence_ready`, and `human_review_needed`;
- defect labels, root-cause labels, corrective-action labels, training labels, playbook labels, reliability metric labels, review meeting labels, experiment labels, verification labels, and no-blame review labels;
- selected-package drawer with local evidence review;
- local synthetic action log;
- collapsed developer trace drawer.

Visual goal: a high-trust no-blame improvement review console for Excellence, operations, training, RCA, and medical-director reviewers. The UI should help reviewers see which synthetic Excellence packages are ready for human review, which need defect, training, RCA, or experiment evidence, which are blocked for human safety review, and which actions remain disabled. Use operational density, clear safety hierarchy, compact badges, disabled action rails, and strong traceability without making the main viewport feel like a spec dump.

Forbidden design implications: do not show defect creation, defect mutation, root-cause assignment, improvement action creation, training assignment, playbook publishing, workflow routing, review meeting scheduling, HR or punitive workflow, audit persistence, event emission, EHR/PM writeback, or production-readiness claims.

## M30 AURA Primary Care Service Playbook Product UI Addendum

Design five M30 AURA Primary Care Service Playbook screens as a synthetic service playbook operating review workspace, not a playbook execution engine and not a static spec viewer:

Routes:
- `/app/m30/primary-care-service-playbook-home`
- `/app/m30/awv-ippe-playbook-builder`
- `/app/m30/tcm-playbook-command-view`
- `/app/m30/chronic-disease-follow-up-playbook`
- `/app/m30/procedure-vaccine-lab-service-guardrail-board`

Required product objects:
- synthetic Playbook package cards such as `Synthetic Playbook Package A` through `Synthetic Playbook Package F`;
- readiness colors green/yellow/red/black;
- owner labels such as `Service Playbook Lead`, `AWV Reviewer`, `TCM Reviewer`, `Chronic Care Reviewer`, `Guardrail Reviewer`, and `Playbook Reviewer`;
- lane labels such as `service_playbook_review`, `awv_ippe_review`, `tcm_review`, `chronic_followup_review`, `service_guardrail_review`, `playbook_ready`, and `human_review_needed`;
- service-line labels, visit-type labels, checklist labels, service-state labels, opportunity labels, guardrail labels, billing-readiness labels, clinical-readiness labels, payer-rule labels, version labels, and human-review labels;
- selected-package drawer with local evidence review;
- local synthetic action log;
- collapsed developer trace drawer.

Visual goal: a high-trust primary-care service playbook review console for AWV/IPPE, TCM, chronic follow-up, RPM, procedure, vaccine, lab, billing-readiness, clinical-readiness, and guardrail reviewers. The UI should help reviewers see which synthetic playbook packages are ready for human review, which need checklist, billing, clinical, payer, or guardrail evidence, which are blocked for human safety review, and which actions remain disabled. Use operational density, clear safety hierarchy, compact badges, disabled action rails, and strong traceability without making the main viewport feel like a spec dump.

Forbidden design implications: do not show playbook execution, checklist completion, service-state transition, billing-readiness calculation, charge/coding/claim behavior, clinical readiness finalization, order creation, payer-rule evaluation, payer calls, infection-control guardrail execution, version publishing, audit persistence, workflow launch, or production-readiness claims.

## M31 AURA Specialty Pack Product UI Addendum

Design five M31 AURA Specialty Pack screens as a synthetic enterprise expansion review workspace, not a deployment engine and not a static spec viewer:

Routes:
- `/app/m31/specialty-pack-catalog`
- `/app/m31/specialty-workflow-composer`
- `/app/m31/specialty-ui-pack-previewer`
- `/app/m31/specialty-metric-and-rcm-mapper`
- `/app/m31/specialty-deployment-simulator`

Required product objects:
- synthetic Specialty package cards such as `Synthetic Specialty Package A` through `Synthetic Specialty Package F`;
- readiness colors green/yellow/red/black;
- owner labels such as `Specialty Lead`, `Workflow Reviewer`, `UI Pack Reviewer`, `RCM Mapper`, `Deployment Reviewer`, and `Specialty Reviewer`;
- lane labels such as `specialty_catalog_review`, `workflow_composer_review`, `ui_pack_review`, `metric_rcm_review`, `deployment_simulation_review`, `specialty_ready`, and `human_review_needed`;
- specialty pack labels, workflow labels, UI pack labels, metric labels, RCM mapping labels, rule-bundle labels, fixture labels, configuration labels, deployment labels, version labels, and SME review labels;
- selected-package drawer with local evidence review;
- local synthetic action log;
- collapsed developer trace drawer.

Visual goal: a high-trust specialty expansion review console for specialty SMEs, workflow designers, UI reviewers, metric and RCM mappers, deployment reviewers, and compliance reviewers. The UI should help reviewers see which synthetic specialty packages are ready for human review, which need workflow, UI, metric, RCM, fixture, or deployment evidence, which are blocked for SME or safety review, and which actions remain disabled. Use operational density, clear safety hierarchy, compact badges, disabled action rails, and strong traceability without making the main viewport feel like a spec dump.

Forbidden design implications: do not show specialty pack installation, enablement, workflow creation, fixture execution, rule-bundle activation, specialty deployment, UI pack publishing, metric persistence, RCM execution, payer calls, clinical decisions, billing/coding/claim behavior, audit persistence, workflow launch, or production-readiness claims.

## M32 AURA Supervision Product UI Addendum

Design five M32 AURA Supervision screens as a synthetic supervision governance and medical-director review workspace, not a signoff engine and not a static spec viewer:

Routes:
- `/app/m32/supervision-assignment-board`
- `/app/m32/chart-review-queue`
- `/app/m32/medical-director-oversight-console`
- `/app/m32/credentialing-and-payer-enrollment-tracker`
- `/app/m32/scope-policy-matrix`

Required product objects:
- synthetic Supervision packet cards such as `Synthetic Supervision Packet A` through `Synthetic Supervision Packet F`;
- readiness colors green/yellow/red/black;
- owner labels such as `Supervision Coordinator`, `Chart Review Coordinator`, `Medical Director`, `Credentialing Coordinator`, `Scope Policy Reviewer`, and `Supervision Reviewer`;
- lane labels such as `assignment_review`, `chart_review_queue`, `medical_director_review`, `credentialing_review`, `scope_policy_review`, `supervision_ready`, and `human_review_needed`;
- NP supervision labels, collaborator labels, chart-review labels, credentialing labels, payer-enrollment labels, scope-policy labels, collaboration-agreement labels, medical-director oversight labels, and human-review labels;
- selected-packet drawer with local evidence review;
- local synthetic action log;
- collapsed developer trace drawer.

Visual goal: a high-trust supervision governance review console for owner NPs, supervised NPs, collaborating physician labels, medical directors, chart review coordinators, credentialing reviewers, scope policy reviewers, and compliance reviewers. The UI should help reviewers see which synthetic supervision packets are ready for human review, which need chart-review, credentialing, payer-enrollment, scope-policy, or medical-director evidence, which are blocked for legal or safety review, and which actions remain disabled. Use operational density, clear safety hierarchy, compact badges, disabled action rails, and strong traceability without making the main viewport feel like a spec dump.

Forbidden design implications: do not show supervision assignment, chart-review routing, chart-review completion, medical director signoff, credentialing mutation, payer enrollment mutation, payer calls, scope-policy enforcement, collaboration-agreement publication, legal conclusions, clinical decisions, billing/coding/claim behavior, audit persistence, workflow launch, or production-readiness claims.

## M34 AURA Developer Platform Product UI Addendum

Design five M34 AURA Developer Platform screens as a synthetic developer operations and contract-readiness review workspace, not an API-key console, SDK generator, CI runner, or static spec viewer:

Routes:
- `/app/m34/developer-portal-home`
- `/app/m34/sdk-explorer`
- `/app/m34/api-key-and-environment-console`
- `/app/m34/sandbox-data-seeder`
- `/app/m34/codex-build-harness-dashboard`

Required product objects:
- synthetic Developer packet cards such as `Synthetic Developer Packet A` through `Synthetic Developer Packet F`;
- readiness colors green/yellow/red/black;
- owner labels such as `Developer Platform Lead`, `SDK Reviewer`, `Environment Reviewer`, `Sandbox Reviewer`, `Build Harness Reviewer`, and `Developer Reviewer`;
- lane labels such as `developer_portal_review`, `sdk_explorer_review`, `environment_console_review`, `sandbox_review`, `build_harness_review`, `developer_ready`, and `human_review_needed`;
- developer sandbox labels, synthetic fixture labels, schema registry labels, contract artifact labels, SDK build labels, event replay labels, API key environment redaction labels, and Codex build harness labels;
- selected-packet drawer with local evidence review;
- local synthetic action log;
- collapsed developer trace drawer.

Visual goal: a high-trust developer-platform review console for developer leads, SDK reviewers, environment/security reviewers, sandbox reviewers, build harness reviewers, and implementation reviewers. The UI should help reviewers see which synthetic Developer Platform packets are ready for human review, which need SDK, environment, sandbox, contract, schema, replay, or harness evidence, which are blocked for security review, and which actions remain disabled. Use operational density, clear safety hierarchy, compact badges, disabled action rails, and strong traceability without making the main viewport feel like a spec dump.

Forbidden design implications: do not show API-key creation, secret display/storage, credential validation, sandbox creation, fixture-patient generation, fixture seeding, SDK generation, SDK builds, schema registration, contract publication, generated-code publishing, event replay, event migration, Codex task execution, Codex run persistence, CI/CD execution, cloud calls, audit persistence, workflow launch, or production-readiness claims.
