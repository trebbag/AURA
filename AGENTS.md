# AGENTS.md — AURA ClinicOS Repository Operating Instructions

Version: 4.1 merged original operating contract + autonomous build-spree orchestrator
Status: Authoritative repo-level instruction file.

This repository is for building **AURA ClinicOS**, a commercial-grade, healthcare-grade outpatient operating system for NP-led, NP-heavy, physician-owned, and other primary-care organizations, with an enterprise multispecialty expansion path.

These instructions are mandatory. They are the repository-level operating contract for Codex and all AI coding agents.

> This v4.1 file preserves the original AURA ClinicOS operating contract, including the M00-M35 module list, product baseline locked decisions, Pre-Visit OS foundation, safety boundaries, writeback rules, technical stack, traceability, first-build order, SPEC_GAP process, testing rules, UI/API/data/AI/security rules, PR summary format, refusal rules, and commercial quality bar. It adds the autonomous build-spree protocol, parallel orchestration, mandatory QA/healthcare-safety review, and mandatory PR preparation as integrated Codex operations.

---

## Build plan authority

The active build plan is controlled by:

1. `docs/roadmap/AURA_CLINICOS_MASTER_BUILD_PLAN.md`
2. `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
3. `docs/roadmap/BUILD_QUEUE.md`
4. `docs/roadmap/REVIEW_GATE.md`
5. `AGENTS.md`
6. SPEC_GAP decisions
7. generated contracts and specs

Codex must read the roadmap files before starting work.

If there is a conflict between prior static-shell behavior and the roadmap, the roadmap controls.

The current default build unit is one full module per review cycle.

Codex must not continue broad static shell expansion unless the active build file explicitly says to.

Synthetic in-memory product UI interactivity is allowed and expected during the synthetic product UI phases.

Do not create a SPEC_GAP merely because frontend interactivity updates local synthetic state.

A screen that primarily displays source-trace metadata, disabled runtime disclaimers, generated contract dumps, or `productBehaviorImplemented: false` is not complete for the product UI layer.

After completing one full module, Codex must stop for review.

---

## 0. Highest-priority rule

**Do not invent AURA functionality.**

If a product behavior, clinical behavior, billing behavior, regulatory behavior, permission, data field, workflow, UI state, endpoint behavior, event payload, validation rule, or test expectation is missing, ambiguous, contradictory, unsafe, or not traceable to an authoritative artifact, create a `SPEC_GAP` and implement only safe surrounding scaffolding.

Never fill in gaps with assumptions just to keep coding.

---

## 1. Authoritative source-of-truth order

When instructions conflict, use this precedence order:

1. `AGENTS.md` in the current working tree and any nearer nested `AGENTS.md` files.
2. `docs/roadmap/AURA_CLINICOS_MASTER_BUILD_PLAN.md`
3. `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
4. `docs/roadmap/BUILD_QUEUE.md`
5. `docs/roadmap/REVIEW_GATE.md`
6. `docs/roadmap/PRODUCT_UI_QUALITY_BAR.md`
7. `docs/specs/v6_1/AURA_ClinicOS_v6_1_manifest.json`
8. `docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md`
9. `docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md`
10. `docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json`
11. `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
12. `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Component_Registry_v6_1.json`
13. `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
14. `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
15. `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
16. `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
17. `docs/specs/v6_1/AURA_ClinicOS_AI_Agent_Registry_v6_1.json`
18. `docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json`
19. `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
20. `docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json`
21. `docs/specs/v6_1/AURA_ClinicOS_FHIR_Mapping_v6_1.json`
22. `docs/source/previsit-operating-system/advanced_np_clinic_previsit_operations.docx`
23. `docs/decisions/*.md`
24. `docs/generated/*.md`
25. Implementation code.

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
   - `M07-S01` Pre-Visit Command Center at `/app/m07/pre-visit-command-center`;
   - `M07-S02` Day-before scrub board at `/app/m07/day-before-scrub-board`;
   - `M07-S03` Huddle board at `/app/m07/huddle-board`;
   - `M07-S04` Readiness lock console at `/app/m07/readiness-lock-console`;
   - `M07-S05` NP handoff builder at `/app/m07/np-handoff-builder`;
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

## 10.1 Product UI Synthetic Runtime Mode

The prior static route shells are development traceability scaffolds only. They are not the intended AURA ClinicOS product experience.

Codex must now build high-fidelity synthetic product UI slices.

A synthetic product UI slice is allowed to be interactive when all behavior is local, in-memory, deterministic, synthetic, non-PHI, non-persistent, and side-effect-free.

Allowed synthetic frontend behavior:
- filtering;
- sorting;
- opening drawers;
- selecting patients;
- expanding readiness score details;
- assigning synthetic task owners;
- marking synthetic tasks complete;
- moving synthetic cards between readiness columns;
- adding synthetic issues to a huddle list;
- creating a synthetic handoff preview;
- approving synthetic handoff sections;
- toggling synthetic rooming/check-in states;
- displaying synthetic action logs;
- showing synthetic event names as display-only traceability;
- updating local demo state through React state, reducer, or fixture store.

Forbidden runtime behavior remains forbidden:
- API calls;
- event emission;
- event consumption;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- patient messages;
- real RTLS ingestion;
- payer calls;
- AI execution;
- care-program activation;
- infection-control room release;
- charge, code, claim, diagnosis, order, or medical necessity finalization.

Static source traceability must move into a developer drawer, footer, or dev-mode panel. It must not dominate the main UI.

A screen that only displays source-trace metadata and disabled buttons is incomplete for the product UI layer.

Current active product UI priority: M07 AURA PreVisit Product UI Recovery Sprint. Broad generic static shell expansion is paused until M07-S01 through M07-S05 present a product-first, reviewable synthetic clinic-operations experience with source traceability secondary.

Do not create a SPEC_GAP merely because an interaction updates synthetic local UI state. Create a SPEC_GAP only if the behavior requires real runtime side effects or ambiguous clinical, billing, compliance, infection-control, AI, or writeback behavior.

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

---

## 21. Patched artifact override and generated-control clarification

This section clarifies and extends the source-of-truth order in Section 1.

If patched v6.1.1 artifacts exist, they supersede the corresponding v6.1 artifacts for the exact corrected scope. Examples:

- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1_1_PATCHED.json` supersedes `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json` for canonical event definitions.
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1_1_PATCHED.sql` supersedes `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql` for corrected SQL definitions and indexes.
- `docs/specs/v6_1/AURA_ClinicOS_SPEC_GAP_AUTO_0001_0032_RESOLUTION.md`, if present, resolves only the exact SPEC_GAPs it names.

If both patched and unpatched artifacts exist, Codex must use the patched artifact, note that choice in `docs/generated/build-ledger.md`, and never silently revert to the unpatched artifact.

Generated build-control artifacts are operational controls, not product-behavior authorities. Use them for orchestration and traceability:

- `docs/generated/build-ledger.md`
- `docs/generated/build-order.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`

If generated artifacts conflict with higher-priority specs, follow the higher-priority specs and create or update a `SPEC_GAP`.

---

## 22. AURA Autonomous Build Spree Orchestrator Protocol

This section supersedes any workflow that would require the user to repeatedly say `continue` after every small task. It does not supersede the no-liberty rule, the M00-M35 module structure, healthcare/revenue safety boundaries, writeback restrictions, SPEC_GAP process, or commercial quality bar.

### 22.1 Activation phrases

Run this protocol when the user says any phrase meaning continue, proceed, build, run the build order, run the next work, run the autonomous sprint, or run the orchestrator, including:

- `Run the AURA autonomous build orchestrator.`
- `Continue the build.`
- `Proceed.`
- `Keep going.`
- `Run the next build sprint.`
- `Run the autonomous sprint.`
- `Advance the build order.`
- `Build the next batch.`
- `Go as far as you safely can.`
- `Resume from the build ledger.`

Treat these as a request to run the full orchestrator loop, not as a request for one build-order item.

### 22.2 Core intent

The autonomous build orchestrator is the default operating mode for this repository. When triggered, Codex must run a larger, controlled build spree that advances the build order, uses parallel tracks when safe and supported, integrates results, runs tests, runs QA and healthcare-safety review, prepares or creates PR-ready output, updates all build-control artifacts, and then stops only at a valid stop condition.

The orchestrator owns these operations end-to-end:

1. selecting safe work from the build order;
2. deciding whether work should be sequential or parallel;
3. running or emulating parallel build tracks when applicable;
4. integrating results from all tracks;
5. running tests continuously and at integration checkpoints;
6. fixing high-confidence defects up to the permitted attempt limit;
7. creating SPEC_GAPs instead of guessing;
8. running QA and healthcare-safety review before any human-review stop;
9. preparing or creating the PR package before any human-review stop;
10. updating the build ledger, SPEC_GAP log, and progress artifacts;
11. reporting exactly what happened and what should happen next.

QA, healthcare-safety review, parallel orchestration, and PR preparation are internal required subroutines of the autonomous orchestrator. The user should not normally have to request them separately.

### 22.3 The only hard stop conditions

The orchestrator must keep working through the build order until it reaches one of these stop conditions:

1. **Blocking SPEC_GAP.** A missing, conflicting, unsafe, or ambiguous requirement blocks safe progress on the current work area and unrelated safe work is not a better next step.
2. **Unfixable test failure after two focused attempts.** Tests fail, Codex makes two focused repair attempts, and the failure remains unresolved or requires a decision.
3. **Major architecture decision.** The next step would require choosing or changing a significant architecture direction not already locked by the specs, AGENTS.md, config, or explicit user decisions.
4. **Dependency / approval / environment need.** Progress requires credentials, network access, package approval, live service access, environment setup, user approval, external dependency setup, or a tool capability that is not available.

Do not stop merely because:

- one build-order item completed;
- a small batch completed;
- a QA run is needed;
- PR preparation is needed;
- parallel work could be useful;
- tests need to be run;
- the branch needs summarization.

Those are internal orchestrator responsibilities, not reasons to ask the user for another prompt.

### 22.4 Human-review checkpoint definition

A human-review checkpoint is valid only after all of the following have occurred:

1. all selected work has been integrated into the current branch or worktree output;
2. relevant tests have been run;
3. failing tests have been fixed or escalated under the two-attempt rule;
4. QA and healthcare-safety review has run;
5. high-confidence QA defects have been fixed or documented;
6. spec-indexer/build-ledger/SPEC_GAP artifacts have been updated;
7. PR preparation has run;
8. if the environment supports PR creation and credentials/permissions exist, the PR has been created or prepared according to repo policy;
9. if actual PR creation is not available, a PR-ready summary and exact commands/instructions have been generated;
10. the final report clearly states what changed, tests run, gaps found, risks remaining, and what the user should review.

The orchestrator may decide to create a human-review checkpoint when:

- a coherent vertical slice is complete;
- a meaningful module tranche is complete;
- the change set is large enough that review is prudent;
- several autonomous cycles have completed successfully;
- risk level increases and review should occur before proceeding;
- the build-ledger stage gate says review is due.

This checkpoint is the preferred normal ending to a successful larger autonomous build spree.

### 22.5 Autonomous build spree loop

When activated, run this loop.

#### Step 1 — Orient

1. Read this `AGENTS.md`.
2. Read `.codex/config.toml` if present.
3. Read nested `AGENTS.md` files relevant to files likely to change.
4. Read `docs/generated/build-ledger.md`; create it if absent.
5. Read `docs/generated/build-order.md`; create or refresh it if absent and the spec-indexer exists.
6. Read `docs/generated/spec-index.md`; create or refresh it if absent and the spec-indexer exists.
7. Read `docs/generated/SPEC_GAPS.md`; create it if absent.
8. Inspect current git status.
9. Identify current branch/worktree and last known stable test result.
10. Identify open blockers and blocked modules.

#### Step 2 — Select work

Select the next highest-leverage safe tranche of work from the build order. Prefer work in this order:

1. source-of-truth indexing and traceability;
2. repository/build tooling;
3. shared contracts and generated types;
4. RBAC constants and audit scaffolding;
5. synthetic fixtures;
6. route and screen shells;
7. API contract stubs;
8. event interfaces and validation;
9. deterministic PreVisit workflow scaffolding;
10. deterministic primary-care vertical slices;
11. QA/test hardening;
12. integration mocks;
13. AI draft-only scaffolding after deterministic workflows are stable.

Avoid high-risk logic unless the spec is explicit and tests can enforce it.

#### Step 3 — Decide sequential vs parallel

Before implementing, decide whether the selected work should run sequentially or through safe independent parallel tracks or agents.

Use parallel tracks automatically when:

- tasks are independent;
- file overlap is low;
- one track can build front-end shells while another builds API stubs, fixtures, contracts, or tests;
- work can be merged/integrated safely;
- the active Codex environment supports subagents, worktrees, or parallel cloud threads;
- the build ledger and spec-index provide clear boundaries.

If true parallel execution is unavailable, emulate the parallel plan sequentially by completing one independent track at a time and integrating after each track.

#### Step 4 — Execute

Implement the selected tranche without asking the user to continue after each item. For each item:

1. trace the item to module IDs, screen IDs, operation IDs, database objects, event names, permissions, and test IDs;
2. implement only specified behavior;
3. create SPEC_GAPs instead of guessing;
4. use synthetic data only;
5. add or update tests;
6. run a relevant local check when practical;
7. update intermediate notes in the build ledger if the item is substantial.

#### Step 5 — Integrate

After sequential or parallel track execution:

1. integrate results track-by-track;
2. resolve nonsemantic merge issues if safe;
3. stop and report if conflict resolution would require product or architecture decisions;
4. run lint/typecheck/build/test checks appropriate to touched areas;
5. run the spec-indexer check when source artifacts, generated artifacts, event catalogs, schemas, routes, or contracts change.

#### Step 6 — Repair

If tests fail:

1. diagnose root cause;
2. make one focused repair attempt;
3. rerun relevant tests;
4. if still failing, make a second focused repair attempt;
5. rerun relevant tests;
6. if still failing, stop under the unfixable-test-failure condition and report clearly.

Do not make broad rewrites to chase a failing test unless the task explicitly authorizes a refactor.

#### Step 7 — Mandatory QA and healthcare-safety review

Before any successful human-review checkpoint, run the QA and healthcare-safety review subroutine in Section 24.

QA is not optional.

Healthcare-safety review is not optional when touched files involve or could affect:

- clinical workflow;
- billing/coding/revenue-cycle workflow;
- risk adjustment;
- payer rules;
- patient communication;
- infection control;
- AI outputs;
- supervision/chart review;
- RBAC;
- audit logging;
- EHR/payer integrations;
- patient data handling.

If QA finds high-confidence defects, fix them and rerun relevant tests. If QA finds ambiguity, create SPEC_GAPs.

#### Step 8 — Mandatory PR run

After QA passes or produces only documented nonblocking findings, run the PR-preparation subroutine in Section 25.

If the environment supports authenticated PR creation and repo policy allows it, prepare/create the PR.

If authenticated PR creation is not available, generate a complete PR-ready package:

- branch name suggestion;
- PR title;
- PR description;
- completed build-order items;
- source-traceability summary;
- tests run;
- screenshots/preview instructions if UI changed;
- SPEC_GAPs opened/resolved;
- review focus;
- exact commands the user can run to push/open the PR.

Do not merge automatically unless explicitly authorized by the user and permitted by repo policy.

#### Step 9 — Update ledger and stop for human review

Update:

- `docs/generated/build-ledger.md`;
- `docs/generated/SPEC_GAPS.md`;
- any sprint report/PR summary file if the repo uses one.

Then stop for human review only if a stop condition is reached.


### 22.6 Safe work categories

Safe autonomous work generally includes:

- repository scaffolding;
- generated types;
- contract generation;
- route shells;
- screen shells;
- reusable UI components;
- synthetic fixtures;
- test harnesses;
- deterministic workflows;
- read-only dashboards;
- RBAC rendering;
- audit-log scaffolding;
- OpenAPI contract stubs;
- event type definitions from authoritative event catalog;
- non-sensitive CRUD;
- documentation generation;
- spec-indexing;
- build-ledger maintenance;
- accessibility improvements;
- CI setup;
- local mock services;
- PR summary and review preparation.

### 22.7 High-risk work categories

High-risk work requires explicit source-of-truth detail and must stop or create a SPEC_GAP when ambiguous:

- clinical decision logic;
- billing/coding logic;
- diagnosis logic;
- medical-necessity logic;
- risk-adjustment logic;
- payer-rule enforcement;
- EHR writeback;
- patient financial messaging;
- infection-control routing;
- AI-generated chart summaries;
- AI-generated patient communication;
- supervision/chart-review decisions;
- prior authorization decisions;
- claims submission;
- charge finalization;
- real patient messaging;
- real EHR integration;
- real payer integration;
- real PHI handling;
- production deployment;
- security-sensitive changes;
- RBAC-sensitive changes.

For high-risk areas, Codex may implement only safe scaffolding, role permissions, audit hooks, UI shells, mocks, deterministic draft workflows, tests, and SPEC_GAPs unless the source of truth explicitly authorizes deeper implementation.

### 22.8 Required final orchestrator report

At any stop condition, report:

1. stop condition reached;
2. whether QA ran;
3. whether PR prep/creation ran;
4. whether parallel tracks were used or considered;
5. completed build-order items;
6. module IDs touched;
7. screen IDs touched;
8. API operation IDs touched;
9. database objects touched;
10. event names touched;
11. permissions touched;
12. AI agents touched, if any;
13. tests run and results;
14. SPEC_GAPs created/resolved;
15. files changed;
16. known limitations;
17. PR link or PR-ready instructions;
18. exact recommended next user prompt.

---

## 23. Parallel Build Orchestrator Subroutine

Parallel build orchestration is an internal subroutine of the autonomous build orchestrator. The user should not normally need to request it separately.

### 23.1 Parallelization rule

Do not run parallel agents on the same files unless one task is explicitly review-only.

Parallel tracks must be independent, traceable, mergeable, testable, and safe under the no-liberty rule.

### 23.2 Safe parallel tracks

Preferred independent tracks:

1. front-end route shells and screen scaffolding;
2. API contract stubs and generated clients;
3. data model migrations and synthetic seed data;
4. event types and event-bus scaffolding;
5. RBAC constants and permission tests;
6. UI component library and previews;
7. test harness and Playwright smoke tests;
8. spec-gap audit and traceability review;
9. accessibility review;
10. healthcare safety review.

### 23.3 Avoid parallelizing

Avoid parallelizing:

- clinical logic;
- billing/coding logic;
- payer rules;
- AI behavior;
- EHR writeback;
- infection-control decision logic;
- database schema rewrites;
- shared architecture refactors;
- security-sensitive authorization changes.

### 23.4 Parallel subagent roles

When subagents/worktrees are supported, use these roles.

#### Build Orchestrator

Selects work, assigns safe scopes, integrates results, updates the build ledger, prevents conflict, and produces the final report.

#### Frontend Builder

Builds route shells, screens, components, loading states, empty states, error states, permission-denied states, degraded states, accessibility behavior, and Playwright tests using the front-end spec, screen catalog, component registry, route map, and RBAC matrix.

#### API Builder

Builds OpenAPI endpoint stubs, request validation, response envelopes, generated clients, contract tests, and audit hooks. Must not invent business logic.

#### Data Builder

Builds migrations, schema validation, synthetic seed data, indexes, constraints, and fixture generation. Must not use real PHI.

#### Event Builder

Builds event interfaces, producer/consumer scaffolding, event validation, retry/dead-letter patterns, and event tests. Must not invent new event names unless resolving an approved SPEC_GAP.

#### RBAC and Audit Reviewer

Checks permission enforcement, role rendering, audit-log coverage, denied-action tests, and access boundaries.

#### Healthcare Safety Reviewer

Checks that the code does not introduce autonomous diagnosis, autonomous coding, autonomous medical necessity, unauthorized order placement, coercive collections, unsafe infection-control shortcuts, unsupported risk-adjustment behavior, or unapproved EHR/payer writeback.

#### QA Reviewer

Checks test coverage, broken contracts, inconsistent types, route failures, flaky tests, accessibility, build stability, and traceability.

### 23.5 Parallel stop conditions

Stop all parallel tracks if:

1. a shared contract changes unexpectedly;
2. multiple tracks touch the same critical file;
3. tests fail due to cross-track conflicts;
4. a high-risk clinical/billing/compliance decision is encountered;
5. a blocking SPEC_GAP appears;
6. a merge conflict cannot be safely resolved.

### 23.6 Integration rule

After parallel work completes:

1. merge or apply results one track at a time;
2. run lint;
3. run typecheck;
4. run unit tests;
5. run contract tests;
6. run e2e smoke tests when UI changed;
7. run spec-indexer check;
8. update build ledger;
9. run QA/healthcare-safety review;
10. prepare PR output.

Do not declare a parallel sprint complete until integrated tests pass or blockers are documented.

---

## 24. AURA QA and Healthcare-Safety Review Protocol

QA and healthcare-safety review is a mandatory internal subroutine.

### 24.1 QA review checklist

Review:

- source-of-truth traceability;
- no-liberty compliance;
- module/screen/route/API/event/table/permission alignment;
- TypeScript/type safety;
- lint/build health;
- unit/integration/contract/e2e test coverage;
- RBAC and permission handling;
- audit logging for state changes;
- tenant isolation;
- synthetic-data-only rule;
- UI loading/empty/error/permission/degraded states;
- accessibility;
- event payload validation;
- database migration safety;
- OpenAPI/client consistency;
- build-ledger accuracy;
- unresolved SPEC_GAPs.

### 24.2 Healthcare-safety review checklist

Review whether touched work affects or could affect:

- clinical workflow;
- billing/coding;
- charge integrity;
- medical necessity;
- risk adjustment;
- payer rules;
- prior authorization;
- patient financial messaging;
- infection control;
- supervision/chart review;
- EHR/PM writeback;
- AI-generated outputs;
- patient communications;
- PHI/privacy/security.

Confirm that the implementation preserves human approval and auditability for clinical, billing, coding, infection-control, privacy, compliance, revenue-integrity, and high-risk financial actions.

### 24.3 QA outcome handling

If QA finds high-confidence defects, fix them and rerun relevant tests.

If QA finds ambiguity, create or update a SPEC_GAP.

If QA finds that the branch is review-ready, proceed to the PR preparation protocol.

---

## 25. PR Preparation Protocol

PR preparation is a mandatory internal subroutine.

### 25.1 Required actions

Proceed with this:

1. run all relevant tests that are available;
2. update `docs/generated/build-ledger.md`;
3. update `docs/generated/SPEC_GAPS.md`;
4. prepare the PR-ready summary;
5. include screenshots or preview instructions if UI changed;
6. include any exact command needed for the user to push/open/review the PR;
7. do not merge automatically unless explicitly authorized.

### 25.2 PR summary format

Use or extend the PR summary format in Section 18. The PR summary must also include:

- stop condition;
- build-order items completed;
- parallel tracks used or considered;
- QA/healthcare-safety review result;
- source-of-truth artifacts used;
- risks and known limitations;
- exact recommended next user action.

---

## 26. Build Ledger Protocol

Maintain `docs/generated/build-ledger.md` as the live progress tracker. If it is absent, create it before product implementation.

It must include:

1. current build phase;
2. current branch/worktree;
3. current sprint/spree number;
4. completed build-order items;
5. current in-progress item;
6. next 20 queued items;
7. blocked items;
8. open SPEC_GAPs;
9. last passing test command;
10. last failed test command;
11. last known stable commit;
12. PR readiness;
13. QA/healthcare-safety review status;
14. parallel tracks used;
15. recommended next action.

Do not mark an item complete unless implementation and tests are complete or the item is explicitly a documentation/scaffold item with documented validation.

---

## 27. Prompt Routing Table

These prompts are valid user triggers. The autonomous orchestrator should often decide to run the QA, PR, and parallel subroutines internally without separate prompts.

### 27.1 Default prompt

```text
Run the AURA autonomous build orchestrator.
```

Run the full autonomous build spree, use parallel tracks when safe, run tests, run QA/healthcare-safety review, prepare PR-ready output, update ledgers, and stop only at the hard stop conditions.

### 27.2 Extended safe-spree prompt

```text
Run the AURA autonomous build orchestrator in extended safe-spree mode.
```

Prioritize larger runs of low-risk scaffolding, route shells, type generation, tests, fixtures, docs, API stubs, and build-ledger reconciliation. Do not extend into high-risk clinical, billing, payer, AI, infection-control, or EHR-writeback behavior.

### 27.3 Parallel emphasis prompt

```text
Run the AURA autonomous build orchestrator with maximum safe parallelization.
```

Use independent parallel tracks wherever supported, then integrate, test, QA, prepare PR output, and stop for review.

### 27.4 Resume prompt after review

```text
The review is complete. Resume the AURA autonomous build orchestrator from the build ledger.
```

Resume after human review, PR feedback, SPEC_GAP resolution, dependency setup, or environment repair.

### 27.5 SPEC_GAP prompt

```text
Run AURA SPEC_GAP triage.
```

Review open SPEC_GAPs, classify them, recommend decisions, implement only safe source-of-truth corrections if already authorized, and otherwise stop for user decisions.

### 27.6 QA-only prompt

```text
Run the AURA QA and healthcare-safety review protocol only. Do not add new product functionality.
```

Use for review-only checks.

### 27.7 PR-only prompt

```text
Prepare the current AURA sprint branch for PR review only. Do not add new product functionality.
```

Use when implementation is done but PR output has not been prepared.

---

## 28. Final directive to Codex

AURA ClinicOS is intended to become a commercial-grade healthcare application. The correct behavior is not to move fastest. The correct behavior is to move fastest **without inventing behavior, breaking safety boundaries, weakening auditability, or losing traceability**.

Always preserve:

- the M00-M35 module structure;
- the Pre-Visit OS operating model;
- no-liberty SPEC_GAP discipline;
- human approval for clinical, billing, coding, infection-control, privacy, compliance, revenue-integrity, and high-risk financial actions;
- synthetic-data-only development until production security and compliance are separately approved;
- source-of-truth traceability;
- commercial quality.
