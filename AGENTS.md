# AGENTS.md — AURA ClinicOS Repository Operating Instructions

This repository is for building **AURA ClinicOS**, a commercial-grade, healthcare-grade outpatient operating system for NP-led, NP-heavy, physician-owned, and other primary-care organizations, with an enterprise multispecialty expansion path.

These instructions are mandatory. They are the repository-level operating contract for Codex and all AI coding agents.

---

## 0. Highest-priority rule

**Do not invent AURA functionality.**

If a product behavior, clinical behavior, billing behavior, regulatory behavior, permission, data field, workflow, UI state, endpoint behavior, event payload, validation rule, or test expectation is missing, ambiguous, contradictory, unsafe, or not traceable to an authoritative artifact, create a `SPEC_GAP` and implement only safe surrounding scaffolding.

Never fill in gaps with assumptions just to keep coding.

---

## 1. Authoritative source-of-truth order

When instructions conflict, use this precedence order:

1. `AGENTS.md` in the current working tree and any nearer nested `AGENTS.md` files.
2. `docs/specs/v6_1/AURA_ClinicOS_v6_1_manifest.json`
3. `docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md`
4. `docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md`
5. `docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json`
6. `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
7. `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
8. `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
9. `docs/specs/v6_1/AURA_ClinicOS_AI_Agent_Registry_v6_1.json`
10. `docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json`
11. `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
12. `docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json`
13. `docs/specs/v6_1/AURA_ClinicOS_FHIR_Mapping_v6_1.json`
14. `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
15. `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Component_Registry_v6_1.json`
16. `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
17. `docs/source/previsit-operating-system/advanced_np_clinic_previsit_operations.docx`
18. `docs/decisions/*.md`
19. `docs/generated/*.md`
20. Implementation code.

If a lower-priority source conflicts with a higher-priority source, follow the higher-priority source and record the conflict in `docs/spec-gaps/`.

---

## 2. Product baseline locked decisions

Build AURA ClinicOS as follows:

- **Initial ideal customer:** NP-led or NP-heavy primary care groups operating in Medicare Advantage / value-based care, with support for physician-owned primary-care groups and other primary-care structures.
- **Commercial optimization:** Medicare Advantage and value-based primary care first, while preserving configurable payer logic for Medicare FFS, commercial, Medicaid, and other payer models.
- **Reference site model:** 4 NPs per site, 1 MA per NP, mostly 30-minute visits.
- **Governance:** NP-owned and led. One autonomous NP owner. Three non-autonomous NPs have collaborating/supervising physician chart review. Medical director handles clinical governance beyond chart review.
- **Visit scope:** NPs see all primary-care visit types.
- **Architecture:** enterprise multispecialty product, but primary care is the fully specified reference implementation.
- **Automation:** v1 supports Level 3/4 automation: visibility, task routing, drafting, and controlled low-risk automation. Level 5 autopilot may be scaffolded only behind disabled feature flags and must never be active by default.
- **Patient engagement:** SMS/web-first with optional portal integration.
- **Roles:** define all roles separately, then allow role bundling for smaller clinics.
- **Readiness scoring:** dynamic weighting by visit type; each score must remain dissectible by domain and subdomain.
- **Stop logic:** configurable by service line, payer, visit type, urgency, compliance risk, clinical risk, and infection-control risk.
- **Quality priority:** HEDIS/STARS, MIPS/MVP, and internal outcomes first.
- **InfectionShield v1:** room/equipment cleaning, respiratory screening, direct-rooming, PPE prompts, and infection-control-ready room status. Enterprise architecture should also include hand hygiene, environmental monitoring, exposure reconstruction, and broader infection-control intelligence.
- **Services to fully specify first:** AWV, TCM, RPM, injections, spirometry, procedure visits, CCM/APCM, preventive + E/M, vaccines, ECG, labs, telehealth, and chronic-disease follow-up.
- **Platform delivery:** SaaS with optional on-prem/edge gateway for RTLS and integration; SMART-on-FHIR embedded launch supported.
- **Technical posture:** Azure-first, Entra identity, vendor-neutral FHIR/HL7 architecture, with concrete implementation tracks for Epic and athenahealth or eClinicalWorks.
- **RTLS baseline:** hybrid BLE/UWB with vendor-neutral RTLS adapters; UWB for room/procedure precision and BLE for broad movement and asset tracking.

---

## 3. Core module list

Use the module registry as the detailed source of truth. The major module set is:

- **M00** — AURA Admin Studio: Platform Shell, Tenant Administration, and Configuration Studio
- **M01** — AURA Trust: Identity, Access, RBAC/ABAC, Consent, and Privacy Enforcement
- **M02** — AURA Flow RTLS: Clinic Digital Twin and RTLS Fusion Engine
- **M03** — AURA Readiness Graph: Visit Readiness Graph and Shared Encounter State
- **M04** — AURA Work: Event Fabric, Workflow Engine, Task Orchestration, and Work Queues
- **M05** — AURA Panel: Panel Intelligence and Proactive Outreach Engine
- **M06** — AURA Access: Scheduling, Access, Visit-Type Optimization, and Capacity Design
- **M07** — AURA PreVisit: Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine
- **M08** — AURA FrontDesk: Registration, Patient Identity, Consent, and Front Desk Readiness
- **M09** — AURA Records: Records, HIE, ADT, Diagnostics, and External Data Retrieval
- **M10** — AURA Medication Sentinel: Medication and Pharmacy Intelligence
- **M11** — AURA RevCycle: Eligibility, Estimates, Payments, Notices, and Financial Experience
- **M12** — AURA Auth: Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention
- **M13** — AURA QualityGuard: Measure Logic, Care Gaps, Outcomes, and Structured Reporting
- **M14** — AURA InfectionShield: Outpatient Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools
- **M15** — AURA CareOps: Care Management Opportunity Engine for TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN
- **M16** — AURA Rooming: Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff
- **M17** — AURA NP Cockpit: NP Decision Cockpit and Encounter Support
- **M18** — AURA Patient Concierge: Patient Engagement Platform
- **M19** — AURA Command Center: Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer
- **M20** — AURA AssetOps: Rooms, Environmental Services, Equipment, Supplies, and Asset Command
- **M21** — AURA Charge Integrity: Claim Readiness, Coding Support, Charge Capture, and Denial Learning
- **M22** — AURA Intelligence: Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence
- **M23** — AURA Copilot: AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation
- **M24** — AURA Govern: AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence
- **M25** — AURA Integrate: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries
- **M26** — AURA Data: Data Platform, Knowledge Graph, Warehouse, Search, and Retention
- **M27** — AURA VirtualCare: Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface
- **M28** — AURA Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration
- **M29** — AURA Excellence: Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop
- **M30** — AURA Primary Care Service Playbook Engine
- **M31** — AURA Specialty Pack Framework and Enterprise Multispecialty Expansion
- **M32** — AURA Supervision, Medical Director, Credentialing, and Chart Review Operations
- **M33** — AURA Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio
- **M34** — AURA Developer Platform, SDK, Internal Tools, and Codex Build Harness
- **M35** — AURA Security Operations, Incident Response, Business Continuity, and Downtime Mode

---

## 4. Pre-Visit Operating System is a behavioral foundation

AURA PreVisit, Readiness Graph, Work queues, Huddle, Rooming, NP Handoff, RevCycle, QualityGuard, CareOps, and Excellence must preserve the uploaded Pre-Visit Operating System’s operating model:

- staff complete all work possible before the NP enters;
- the NP starts at decision-making rather than discovery;
- every visit receives clinical, revenue, quality, patient, and NP readiness preparation;
- every unresolved item has an owner, due date, status, escalation path, and audit trail;
- the one-page NP handoff is the central output of pre-visit work;
- revenue maximization means appropriate and compliant capture, denial prevention, and complete documentation, not coercive collection, upcoding, unnecessary care, or duplicate billing;
- no-blame defect learning is required whenever the NP discovers preventable missing work.

---

## 5. Healthcare, revenue, and compliance safety boundaries

The system may:

- draft;
- summarize;
- route;
- flag;
- recommend;
- prepare;
- score;
- queue;
- simulate;
- generate worklists;
- generate source-linked handoffs;
- create charge candidates;
- surface diagnosis evidence for review;
- suggest orders for human approval.

The system must **never autonomously**:

- diagnose;
- finalize medical necessity;
- finalize billing or coding;
- submit charges;
- submit claims;
- place clinical orders;
- deny care;
- override infection-control protocols;
- make legal conclusions;
- make high-risk financial decisions;
- manipulate risk adjustment for revenue rather than patient-care documentation;
- pressure patients into payment or away from medically needed care.

Human approval and audit logging are required for clinical, billing, coding, infection-control, privacy, compliance, revenue integrity, and high-risk financial actions.

---

## 6. Writeback rules

AURA may write back to the EHR/PM only when explicitly specified and properly authorized:

Allowed writeback classes:

- tasks;
- statuses;
- structured intake data;
- forms;
- staff-verified pre-visit data;
- handoff summaries;
- patient messages;
- operational timestamps;
- audit-safe status updates.

Human approval required:

- charge candidates;
- diagnosis evidence;
- order suggestions;
- coding suggestions;
- medical necessity documentation;
- clinical plan changes;
- high-risk patient communications.

Never autonomous:

- final diagnoses;
- final codes;
- final medical necessity;
- final charges;
- clinical orders;
- claim submission;
- patient care denial.

---

## 7. Technical stack and architecture expectations

Use the project stack unless a task explicitly says otherwise:

- **Frontend:** React / Next.js / TypeScript.
- **Patient web:** responsive PWA-first, SMS/web-first entry points.
- **Backend:** TypeScript API services. Prefer NestJS-style modularity if the scaffold introduces a backend framework.
- **Architecture:** microservices-leaning hybrid; clear service boundaries; modular at the repo level from day one.
- **Identity:** Microsoft Entra ID / OIDC / SAML-ready.
- **Cloud:** Azure-first.
- **Data:** Azure SQL or Azure Database for PostgreSQL as selected by implementation decision; preserve vendor-neutral abstraction where practical.
- **Contracts:** OpenAPI-first, generated clients, event catalog-driven payloads.
- **Events:** event-driven architecture with canonical event names and payload schemas from the event catalog.
- **Workflow:** Temporal-like durable workflow semantics where workflow orchestration is needed.
- **Rules:** rules engine for payer rules, safety gates, standing orders, eligibility, quality, infection-control, and stop logic.
- **AI:** vendor/model agnostic; use rules + predictive ML + LLM/RAG + optimization models + knowledge graph + simulation engine + human-in-loop review.
- **Data security:** synthetic data only until production-grade security and compliance are separately reviewed.

---

## 8. Required implementation traceability

Every PR and every substantial code change must identify:

- module IDs implemented;
- screen IDs implemented;
- route paths implemented;
- OpenAPI operation IDs implemented;
- database objects created or changed;
- event names produced or consumed;
- RBAC permissions enforced;
- test IDs or acceptance criteria satisfied;
- spec paths used;
- SPEC_GAPs opened or resolved.

If a change cannot be traced to a source-of-truth artifact, do not implement it without a SPEC_GAP.

---

## 9. Required task flow for Codex

For every coding task:

1. Read this `AGENTS.md`.
2. Identify source-of-truth artifacts.
3. State the smallest safe scope.
4. List files likely to change.
5. List modules, screens, endpoints, tables, events, permissions, and tests involved.
6. Identify assumptions and risks.
7. Create SPEC_GAPs for missing or contradictory instructions.
8. Implement only the approved/bounded scope.
9. Add tests.
10. Run relevant tests.
11. Summarize what changed, how to test it, and remaining gaps.

Do not start with broad implementation. Do not implement the whole product in one task.

---

## 10. First-build order

The first implementation sequence should be:

1. Spec indexer and generated source-of-truth map.
2. Monorepo scaffold and CI/test harness.
3. Shared contracts from OpenAPI, event catalog, RBAC, route map, and screen catalog.
4. Synthetic fixture model for the reference clinic: 4 NPs, 1 MA per NP, 30-minute visits, supervising physician chart-review queue.
5. AURA PreVisit vertical slice:
   - Schedule Readiness Board;
   - Visit Readiness Detail;
   - Role-Based Work Queue;
   - Morning Huddle Board;
   - NP Handoff Viewer;
   - Audit log.
6. AURA FrontDesk and Rooming shell.
7. AURA RevCycle shell.
8. AURA QualityGuard shell.
9. AURA InfectionShield shell.
10. AURA CareOps shell.
11. AURA Flow/RTLS mock adapter.
12. AURA Copilot draft-only layer.

Do not start with live AI, live EHR, live payer, live PHI, or live RTLS integrations.

---

## 11. SPEC_GAP process

Create SPEC_GAP files in `docs/spec-gaps/` using the template.

Use this when:

- a required field is missing;
- a workflow branch is ambiguous;
- a permission is not defined;
- the UI screen contradicts the OpenAPI contract;
- a module spec conflicts with another artifact;
- a compliance-sensitive action lacks human-approval instructions;
- Codex would otherwise need to guess.

SPEC_GAP files must include:

- title;
- area/module;
- source artifact(s);
- missing or conflicting detail;
- why Codex cannot decide;
- safe implementation fallback;
- recommended decision options;
- recommended option;
- status.

---

## 12. Testing requirements

Every implementation task must include relevant tests.

Use these categories as applicable:

- unit tests;
- integration tests;
- OpenAPI contract tests;
- database migration tests;
- event payload/schema tests;
- RBAC/ABAC tests;
- audit-log tests;
- Playwright UI tests;
- accessibility tests;
- degraded-mode tests;
- AI safety/evaluation tests;
- healthcare workflow tests;
- RCM compliance tests;
- infection-control safety tests;
- synthetic fixture tests;
- load/performance tests for command-center surfaces.

A task is not complete until tests run or the blocker is clearly documented.

---

## 13. UI/front-end implementation rules

When implementing UI:

- use the front-end extreme-detail spec first;
- use the route map for routes;
- use the screen catalog for screen IDs and behavior;
- use the component registry for reusable components;
- use RBAC matrix for visibility and allowed actions;
- include loading, empty, error, permission-denied, degraded, and audit-visible states;
- include keyboard and screen-reader behavior;
- include responsive behavior;
- include dev-mode display of module ID and screen ID;
- do not invent UI actions not specified.

---

## 14. API/backend implementation rules

When implementing APIs:

- use OpenAPI operation IDs exactly;
- validate requests;
- return consistent response envelopes;
- enforce RBAC/ABAC;
- emit audit events for state changes;
- use idempotency where specified or where repeated writes are likely;
- never create clinical/billing/autonomous actions outside allowed boundaries;
- write contract tests;
- document SPEC_GAPs if OpenAPI, SQL, and module specs disagree.

---

## 15. Data and event rules

When implementing data or event behavior:

- follow the canonical SQL model unless a SPEC_GAP identifies a problem;
- preserve tenant isolation;
- use synthetic fixtures only;
- ensure auditability for regulated workflow state changes;
- use event names and payloads from the event catalog;
- record producer, consumer, retry, idempotency, and error behavior where applicable;
- never store secrets or PHI in logs.

---

## 16. AI implementation rules

AI features must be draft-only until explicitly approved.

Required for AI features:

- source attribution;
- confidence/uncertainty display;
- human review state;
- audit logging;
- prompt/version tracking;
- refusal/escalation behavior;
- hallucination and unsafe-output tests;
- no autonomous clinical, billing, coding, or denial decisions.

Use the AI agent registry. Do not invent agents, tools, prompts, or policies outside the registry/spec without a SPEC_GAP.

---

## 17. Security and privacy rules

- Never commit secrets.
- Never use real PHI.
- Never generate fake data that resembles a real patient’s identifying information.
- Preserve tenant isolation.
- Use Entra/OIDC-ready auth patterns.
- Enforce RBAC/ABAC in UI and API.
- Log access and state changes.
- Do not log sensitive payloads unnecessarily.
- Use least privilege.
- Treat every patient-facing, billing-facing, and clinical-facing action as auditable.

---

## 18. Pull request summary format

Every PR or completion summary must include:

```markdown
## What changed

## Source-of-truth artifacts used

## Traceability
- Modules:
- Screens:
- Routes:
- Endpoints:
- Tables:
- Events:
- RBAC permissions:
- Tests:

## Acceptance criteria satisfied

## Tests run

## SPEC_GAPs opened/resolved

## Risks and next recommended step
```

---

## 19. What to refuse or stop doing

Stop and create a SPEC_GAP if asked to:

- finalize diagnoses, codes, charges, orders, or medical necessity automatically;
- implement collections pressure or denial-of-care logic;
- bypass human approval for clinical/billing/infection-control high-risk actions;
- use real patient data;
- use real payer/EHR credentials;
- implement workflow not present in specs;
- delete source-of-truth artifacts;
- rewrite architecture without an approved migration plan.

---

## 20. Commercial quality bar

Build toward a world-class, commercial healthcare application where quality, outcomes, patient trust, staff performance, revenue integrity, and operational excellence are higher than ordinary clinics.

Commercial quality means:

- accurate behavior;
- reliable workflows;
- beautiful and accessible UI;
- traceability;
- auditability;
- test coverage;
- security;
- maintainability;
- operational clarity;
- no hidden assumptions;
- no unsafe automation;
- no compliance shortcuts.
