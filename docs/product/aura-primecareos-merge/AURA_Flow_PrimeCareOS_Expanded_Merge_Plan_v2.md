# AURA + Flow + PrimeCareOS Expanded Merge Plan v2

This combined markdown file includes the expanded merge strategy, end-to-end narrative, and Codex implementation playbook.

# AURA + Flow + PrimeCareOS Expanded Merge Plan v2

## Executive decision

The unified product should be AURA ClinicOS. AURA is the platform and source-of-truth shell. Flow is the working operational kernel that should remain intact until AURA equivalents prove feature parity. PrimeCareOS is the product augmentation blueprint that makes the platform richer, more profitable, more analytically advanced, and more patient/staff-centered.

## Why this merge order matters

Flow is already a working app with a live encounter lifecycle, room operations, role-based workflow boards, revenue cases, Entra/Azure staging patterns, and tests. AURA is broader and more strategic, but much of it is currently scaffold/static shell work. Therefore Codex should not throw away Flow. It should wrap and enrich Flow, then gradually port Flow screens into AURA's platform contract.

## Non-negotiable merge rules

- AURA owns brand, monorepo root, module registry, source-of-truth, contracts, guardrails, and future enterprise platform.
- Flow owns the first live runtime for encounter state, rooms, tasks, alerts, revenue cases, role boards, admin configuration, and Azure/Entra runbooks.
- PrimeCareOS owns the augmentation backlog for readiness, access, financial intelligence, patient experience, AI agents, payer strategy, analytics, digital twin, and ethical profitability.
- Never replace a working Flow behavior with an AURA shell-only concept. Replace only after feature parity, regression tests, and traceability are complete.
- All high-risk AI, clinical, billing, patient-message, and writeback actions remain draft-only or human-reviewed until governance is implemented.

## Expanded domain merge decisions

### Platform foundation and repo strategy

**AURA contribution.** AURA supplies the platform identity, source-of-truth discipline, module registry, contract generator, synthetic fixtures, shell harnesses, and future enterprise module catalog.

**Flow contribution.** Flow supplies the first working production-shaped runtime: Fastify/Prisma/Zod API, React/Vite operator UI, Entra/Azure runbooks, tests, scripts, and operational workflows.

**PrimeCareOS contribution.** PrimeCareOS supplies the richer target product behavior: access, financial intelligence, care gaps, patient satisfaction, payer intelligence, AI agents, analytics, digital twin, and profitability optimization.

**Merge decision.** Start the new repo from AURA so the platform retains source-trace governance. Import Flow as the working runtime kernel. Treat PrimeCareOS as the augmentation blueprint. Avoid reimplementing Flow until a feature-compatible AURA route passes regression tests.

**Codex action.** Create packages/runtime-flow or services/flow-api from Flow backend; create apps/staff-web-flow from Flow frontend for baseline; then port screens into apps/web under AURA routes behind feature flags.

### Encounter lifecycle and workflow state

**AURA contribution.** AURA has the future Visit Readiness Graph, Work module, Command Center, Rooming, NP Cockpit, and event taxonomy but many surfaces are currently static/shell-only.

**Flow contribution.** Flow already implements the central encounter lifecycle: Incoming -> Lobby -> Rooming -> ReadyForProvider -> Optimizing -> CheckOut -> Optimized, with versioned status movement and role-specific boards.

**PrimeCareOS contribution.** PrimeCareOS expands the lifecycle with pre-visit readiness, clinical/financial/operational/patient/revenue/experience scoring, huddles, post-visit loop closure, and revenue/care-gap overlays.

**Merge decision.** Preserve Flow statuses as the v1 operational spine. Add AURA VisitGraph states as overlays and metadata, not replacements. Add readiness blockers that can prevent stage transitions only through explicit guardrail policies and waiver reasons.

**Codex action.** Extend Encounter DTOs with readinessSummary, financialClearance, careGapSummary, agentSummary, sourceFreshness, and transitionGuards. Do not rename existing Flow statuses until adapter tests are passing.

### Front desk, access, and patient concierge

**AURA contribution.** AURA has FrontDesk, Patient Concierge, Access, PreVisit, Trust, and Work shells for identity, check-in, forms, financial scripting, and communications.

**Flow contribution.** Flow has a working CheckInView with incoming/lobby queues, clinic/provider/reason selection, walk-ins, insurance/registration/contact verification, eligibility, estimates, prior auth, and referral status fields.

**PrimeCareOS contribution.** PrimeCareOS adds Patient 360, identity confidence, omnichannel inbox, AI phone/chat, patient forms, no-show prediction, financial scripts, service recovery, lead conversion, and scheduling optimization.

**Merge decision.** Keep Flow check-in behavior. Add AURA/Prime panels as drawers and badges first, then introduce dedicated AURA routes for Patient 360, Inbox, Eligibility Center, and Scheduling Workbench. Check-in remains the day-of access route.

**Codex action.** Add shared front-end components and BFF endpoints; extend check-in state with read-only readiness/financial/communication summaries before allowing write actions.

### MA rooming and top-of-license work

**AURA contribution.** AURA M16 defines Rooming cockpit, telehealth pre-rooming, vitals protocol assistant, standing-order panel, and final handoff shell requirements.

**Flow contribution.** Flow has a working MA Board with status columns, safety modal, room pre-check, timers, wall mode, and encounter detail route.

**PrimeCareOS contribution.** PrimeCareOS adds MA top-of-license action boards, vitals protocols, care gap prompts, standing orders, handoff completeness, room/supply readiness, and MA workload fairness.

**Merge decision.** Retain Flow MA Kanban and room transition mechanics. Add rooming checklist/handoff primitives inside encounter detail and MA card drawers. Require source-backed policy rules before enabling standing-order execution.

**Codex action.** Implement RoomingChecklist and HandoffDraft APIs with synthetic fixture data first; high-risk standing-order actions remain draft/task-only until guardrails and tests pass.

### NP cockpit and clinical handoff

**AURA contribution.** AURA M17 frames NP Cockpit, supervision, chart review, and medical-director oversight as first-class module concerns.

**Flow contribution.** Flow has a Clinician Board and Encounter Detail experience for patients ready for provider or in optimizing state, plus service capture support fields.

**PrimeCareOS contribution.** PrimeCareOS adds SBAR provider handoff, patient agenda, MA-completed tasks, unresolved blockers, care gaps, documentation reminders, cost concerns, and NP scope/credentialing awareness.

**Merge decision.** Do not turn AURA into an EHR or autonomous clinical decision engine. Use NP Cockpit to prepare context, surface source evidence, and close operational loops. The NP remains accountable for clinical decisions and EHR documentation.

**Codex action.** Build NPBrief API and UI side panel; add supervision/charts-review flags with audit events; prohibit diagnosis/order/final coding actions in agent runtime.

### Revenue cycle and financial intelligence

**AURA contribution.** AURA M11/M12/M21/M33 define RevCycle, authorization, charge integrity, and value-based contract modules.

**Flow contribution.** Flow already has RevenueCase, financial readiness, checkout collection, charge capture, provider clarification, revenue checklist, closeout, Athena handoff, and revenue sync worker infrastructure.

**PrimeCareOS contribution.** PrimeCareOS adds eligibility center, estimates, Good Faith Estimate/self-pay support, auth/referral closure, denial prevention, underpayment detection, payer burden, contract variance, AWV/APCM/CCM/TCM eligibility, and revenue leakage waterfall.

**Merge decision.** Use Flow RevenueCase as the initial runtime schema and expand it rather than discarding it. Add new revenue risk calculations as adjunct tables/events. Keep final coding/claim/appeal submission human-reviewed.

**Codex action.** Create revenue_risk, claim_readiness, payer_contract, underpayment_variance, denial_prediction, and care_program_eligibility tables/services. Keep Athena handoff as an integration boundary until live integration is approved.

### Analytics, digital twin, and continuous improvement

**AURA contribution.** AURA Intelligence, Excellence, Value-Based, Command Center, and Playbook modules define the future analytics/digital twin layer.

**Flow contribution.** Flow has owner analytics, daily rollups, dashboard endpoints, room analytics, and operational reporting that reflect what Flow controls today.

**PrimeCareOS contribution.** PrimeCareOS adds P&L cockpit, margin by slot/provider/payer/room, cash forecast, staff fairness, payer profitability, marketing ROI, quality forecast, experiments, and simulation.

**Merge decision.** Keep Flow analytics as the trustworthy first telemetry layer. Add a semantic metric layer and event stream. Use simulations for recommendation support, not automatic operational changes, until governance is mature.

**Codex action.** Build metric registry, analytics views, event warehouse pipeline, and DigitalTwin service with synthetic scenarios before connecting real cost/payer data.

### AI agents and governance

**AURA contribution.** AURA Copilot and Govern provide shells for prompt registry, tool approval, RAG source viewer, agent inspector, model evaluation, and safety boundaries.

**Flow contribution.** Flow has no production AI runtime, which is good because it avoids unsafe hidden behavior in the working app.

**PrimeCareOS contribution.** PrimeCareOS describes the agents: concierge, scheduling, eligibility, readiness, denial prevention, care gap, payment, staff copilot, manager, experiment, plus governance requirements.

**Merge decision.** AURA owns the AI runtime and governance. PrimeCareOS defines agent behavior. Flow screens receive AI as draft-only sidecars, badges, and task creators until human review and audit are implemented.

**Codex action.** Implement AgentRun, AgentRecommendation, ToolApproval, PromptVersion, SourceCitation, EvaluationResult, and HumanDecision models before giving agents workflow write privileges.


## Target monorepo structure


```text
aura-clinicos/
  apps/
    web/                         # AURA Next staff web shell, final destination for screens
    staff-web-flow/              # Flow React/Vite app preserved for baseline and regression
    patient-portal/              # Future patient-facing portal
  services/
    flow-api/                    # Flow Fastify/Prisma backend imported as working runtime
    aura-bff/                    # AURA facade APIs that enrich Flow data
    readiness/                   # Visit readiness scoring and issue engine
    rev-intelligence/            # Revenue at risk, claim readiness, denials, payer burden
    agents/                      # Agent runtime, prompt registry, tool approval, evals
    analytics/                   # Metrics, rollups, digital twin, experiment services
  packages/
    contracts/                   # AURA source-of-truth generated contracts
    flow-domain/                 # Flow DTOs and status enums extracted for reuse
    aura-domain/                 # AURA/PrimeCareOS domain types and Zod schemas
    ui/                          # Shared UI components used by Flow and AURA screens
    test-fixtures/               # Synthetic clinic scenarios only
    integrations/                # EHR/PM, payer, clearinghouse, comms, payment adapters
  docs/
    source-of-truth/
    merge/
    product/
    technical/
    qa/
```

## Backend merge strategy

Flow's Fastify/Prisma backend should be imported as the first runtime service. AURA should not immediately rewrite it. Instead, Codex should create an AURA BFF layer that reads Flow state and returns enriched AURA view models: readiness summaries, financial clearance, revenue at risk, care-gap opportunities, patient experience flags, source freshness, and agent recommendations. Once the facade is stable, route-by-route migrations can move logic into dedicated AURA services.

## Frontend merge strategy

The Flow frontend should adapt through an additive overlay pattern. The first pass should add AURA context, shared badges, drawers, and sidecars to the existing Flow routes. The second pass should extract common Flow components into packages/ui and packages/flow-domain. The third pass should port each screen into AURA's Next route taxonomy while keeping the old Flow screen as a regression baseline.

## Phased implementation

### P0 - Repo and safety foundation
Create new AURA-root repo; import Flow as working runtime; preserve Flow builds/tests; add contract trace map; define feature flags; establish synthetic data and no-PHI guardrails.

### P1 - Flow-preserving AURA shell
Keep Flow frontend runnable; add AURA context header, sidebar grouping, shared badges, Patient360 drawer placeholder, readiness summary stubs, role-aware route mapping, and regression tests.

### P2 - Data-backed readiness and revenue overlays
Implement Visit Readiness, financial clearance, eligibility summaries, care-gap summaries, revenue-at-risk, task priority reasons, and screen drawers using Flow API facades.

### P3 - New AURA modules around Flow
Add Patient Concierge/InBox, Scheduling Workbench, Eligibility Center, Auth/Referral Center, NP Cockpit, Agent Console, Denial/Underpayment, Payer Intelligence, Population Health.

### P4 - Optimization and intelligence
Add digital twin, experiments, advanced forecasting, staff fairness, payer strategy, value-based performance, RTLS/asset/inventory integrations, and governed automation escalation.

## Expanded end-to-end narrative

### 1. Demand enters AURA
A new lead, existing patient call, portal message, referral, online booking attempt, or campaign response enters the Patient Concierge/InBox layer. The system identifies the patient or opens identity resolution, classifies intent, detects urgency, and creates a safe next action.

### 2. Scheduling and access choose the right slot
The scheduling layer uses Flow's IncomingSchedule and appointment concepts, then augments them with PrimeCareOS slot value, no-show risk, continuity, patient preference, provider scope, payer requirements, and room/staff capacity.

### 3. Pre-visit readiness starts immediately
Once the patient is scheduled, AURA creates a Visit Readiness record. The readiness score decomposes into clinical prep, financial clearance, operational readiness, patient readiness, revenue readiness, and experience readiness. Missing items become tasks.

### 4. The day-before scrub and huddle prepare the clinic
M07 PreVisit and M19 Command Center generate a huddle board. Staff see tomorrow's unresolved blockers, patients likely to no-show, referral/auth gaps, records missing, high-value care opportunities, and revenue at risk.

### 5. The clinic day begins in the Today Command Center
Flow's existing overview/pipeline becomes the AURA command center. The user still sees real Flow stages, rooms, tasks, and alerts, but each item is enriched with readiness, financial, care-gap, and agent-suggested next action context.

### 6. Check-in clears identity, forms, payer, and patient expectations
The Flow CheckInView keeps its core intake mechanics. AURA adds identity confidence, eligibility detail, forms/consent checklist, estimate explanation, service recovery, no-show rescue, and Patient360 drawer.

### 7. Lobby and room flow remain Flow-first
Flow's stage timers, room pre-check, safety assist, and MA board remain the live day-of flow. AURA adds guardrails, room readiness scoring, room/supply/infection/RTLS overlays, and bottleneck recommendations.

### 8. MA rooming becomes a top-of-license cockpit
The MA uses the Flow MA board and encounter detail, now enriched with vitals protocol, repeat BP, med rec, screenings, vaccine/specimen readiness, care-gap chips, and handoff completion.

### 9. The NP receives a prepared brief
The Clinician Board and Encounter Detail show a source-linked SBAR, patient agenda, MA-completed tasks, unresolved blockers, care gaps, patient experience notes, and documentation integrity reminders. The NP remains the clinical decision-maker.

### 10. Checkout closes the operational, financial, and care loop
Flow checkout templates remain in use, but AURA adds closure-loop tracking for follow-up, labs, imaging, referrals, care-management consent, patient instructions, payments, surveys, and unresolved post-visit tasks.

### 11. Revenue readiness prevents downstream leakage
Flow RevenueCase becomes the runtime base. AURA/PrimeCareOS add claim readiness score, payer-specific blockers, denial risk, underpayment detection, payer burden, and human-reviewed appeal draft workflows.

### 12. Post-visit analytics improve the next day
Events from access, scheduling, readiness, rooming, checkout, tasks, revenue, and agents feed analytics. Managers see root causes, revenue leakage, staff burden, patient friction, quality gaps, and experiments.

### 13. AURA learns without silently taking over
Agents generate drafts, recommendations, scores, and tasks. High-risk actions require human review. The Agent Console captures confidence, source data, user decisions, override reasons, and outcomes.

## Codex merge prompt


You are building a new AURA ClinicOS repository that merges AURA, Flow, and PrimeCareOS.
Use AURA as the root platform and source-of-truth contract system. Import Flow without breaking its current runtime behavior. Use PrimeCareOS as the augmentation backlog.

Implementation priorities:
1. Preserve Flow builds, tests, routes, API behavior, and encounter lifecycle.
2. Add AURA contract traceability and module IDs to every imported Flow feature.
3. Add the shared UI augmentation components: context header, readiness badge, financial clearance badge, revenue-at-risk chip, care-gap chip, Patient 360 drawer, agent sidecar, source evidence chips, audit mini timeline, guardrail banners.
4. Extend Flow DTOs through adapters, not destructive model rewrites.
5. Implement readiness/revenue/care-gap summaries as read-only overlays first.
6. Only enable actions after RBAC/ABAC, audit, validation, idempotency, and tests are implemented.
7. Keep all AI draft-only until AgentRun, ToolApproval, HumanDecision, EvaluationResult, and AuditEvent are implemented.
```


---

# Expanded End-to-End Narrative of the Unified AURA App

## 1. Demand enters AURA
A new lead, existing patient call, portal message, referral, online booking attempt, or campaign response enters the Patient Concierge/InBox layer. The system identifies the patient or opens identity resolution, classifies intent, detects urgency, and creates a safe next action.

## 2. Scheduling and access choose the right slot
The scheduling layer uses Flow's IncomingSchedule and appointment concepts, then augments them with PrimeCareOS slot value, no-show risk, continuity, patient preference, provider scope, payer requirements, and room/staff capacity.

## 3. Pre-visit readiness starts immediately
Once the patient is scheduled, AURA creates a Visit Readiness record. The readiness score decomposes into clinical prep, financial clearance, operational readiness, patient readiness, revenue readiness, and experience readiness. Missing items become tasks.

## 4. The day-before scrub and huddle prepare the clinic
M07 PreVisit and M19 Command Center generate a huddle board. Staff see tomorrow's unresolved blockers, patients likely to no-show, referral/auth gaps, records missing, high-value care opportunities, and revenue at risk.

## 5. The clinic day begins in the Today Command Center
Flow's existing overview/pipeline becomes the AURA command center. The user still sees real Flow stages, rooms, tasks, and alerts, but each item is enriched with readiness, financial, care-gap, and agent-suggested next action context.

## 6. Check-in clears identity, forms, payer, and patient expectations
The Flow CheckInView keeps its core intake mechanics. AURA adds identity confidence, eligibility detail, forms/consent checklist, estimate explanation, service recovery, no-show rescue, and Patient360 drawer.

## 7. Lobby and room flow remain Flow-first
Flow's stage timers, room pre-check, safety assist, and MA board remain the live day-of flow. AURA adds guardrails, room readiness scoring, room/supply/infection/RTLS overlays, and bottleneck recommendations.

## 8. MA rooming becomes a top-of-license cockpit
The MA uses the Flow MA board and encounter detail, now enriched with vitals protocol, repeat BP, med rec, screenings, vaccine/specimen readiness, care-gap chips, and handoff completion.

## 9. The NP receives a prepared brief
The Clinician Board and Encounter Detail show a source-linked SBAR, patient agenda, MA-completed tasks, unresolved blockers, care gaps, patient experience notes, and documentation integrity reminders. The NP remains the clinical decision-maker.

## 10. Checkout closes the operational, financial, and care loop
Flow checkout templates remain in use, but AURA adds closure-loop tracking for follow-up, labs, imaging, referrals, care-management consent, patient instructions, payments, surveys, and unresolved post-visit tasks.

## 11. Revenue readiness prevents downstream leakage
Flow RevenueCase becomes the runtime base. AURA/PrimeCareOS add claim readiness score, payer-specific blockers, denial risk, underpayment detection, payer burden, and human-reviewed appeal draft workflows.

## 12. Post-visit analytics improve the next day
Events from access, scheduling, readiness, rooming, checkout, tasks, revenue, and agents feed analytics. Managers see root causes, revenue leakage, staff burden, patient friction, quality gaps, and experiments.

## 13. AURA learns without silently taking over
Agents generate drafts, recommendations, scores, and tasks. High-risk actions require human review. The Agent Console captures confidence, source data, user decisions, override reasons, and outcomes.


---

# Codex Implementation Playbook

## Mission
Create a new AURA ClinicOS repository that merges AURA, Flow, and PrimeCareOS into one product. AURA is the platform. Flow is the working operational kernel. PrimeCareOS is the augmentation spec.

## Import order
1. Start from AURA repo structure.
2. Import Flow backend into services/flow-api.
3. Import Flow frontend into apps/staff-web-flow unchanged.
4. Preserve all Flow pnpm scripts/tests and make them callable from root workspace.
5. Extract shared Flow status enums, DTOs, and API clients into packages/flow-domain.
6. Build AURA BFF/readiness/revenue/agent services around Flow runtime.
7. Add frontend overlays to Flow screens behind feature flags.
8. Port routes into AURA apps/web only after Flow parity tests pass.

## Do not do
- Do not delete working Flow screens.
- Do not replace Flow runtime behavior with AURA shell metadata.
- Do not implement AI autopilot.
- Do not use real PHI.
- Do not allow final coding, claim submission, medical necessity, clinical orders, diagnosis, or patient-facing clinical advice without authorized human review.

## First 20 implementation tasks
1. BE-001 (P0) - Import Flow backend: Move Flow src/prisma/tests/scripts into AURA monorepo service while preserving pnpm scripts and tests.
2. BE-002 (P0/P1) - Extract Flow DTOs: Shared types for Encounter, RevenueCase, Task, Room, Alert, Patient, status enums, and API envelopes.
3. BE-003 (P1/P2) - Create AURA BFF facade: Expose AURA route-friendly APIs that read Flow runtime state and add readiness/revenue/care-gap overlays.
4. BE-004 (P2) - Visit Readiness scorer: Score financial, clinical, operational, patient, revenue, and experience readiness; create tasks; persist explanation.
5. BE-005 (P2/P3) - Revenue-at-risk and claim readiness: Extend Flow RevenueCase with denial-risk, auth/referral, expected allowed, underpayment, payer burden, and leakage waterfall services.
6. BE-006 (P3) - Agent runtime: Prompt registry, tool approval, RAG source viewer, structured outputs, human review, audit log, evaluations.
7. BE-007 (P1) - Shared AURA component library: Build reusable badges, drawers, sidecars, score cards, evidence chips, audit timeline, guardrail banners.
8. BE-008 (P3/P4) - Semantic analytics layer: Metric definitions, event ingestion, rollups, forecast views, digital twin inputs.
9. FE-001 (P1 overlay, P2 data-backed summary, P3 agent sidecar) - Augment OverviewPage with AURA/PrimeCareOS overlays on /: AURAContextHeader with tenant, site, role, freshness, integration health, and feature flags.; Today Command Center metric strip: Visit Readiness avg, Revenue at Risk, Open Care Opportunities, No-show rescue, Staff load.; Decision Feed panel: top 5 manager/role next-best actions with impact estimate and accept/defer buttons.; ...
10. FE-002 (P1/P2) - Augment CheckInView with AURA/PrimeCareOS overlays on /checkin: PatientIdentityConfidencePanel with duplicate-risk warning and minimum-necessary identity detail.; VisitReadinessRibbon above selected incoming/lobby patient: financial, forms, consent, clinical prep, patient readiness, revenue readiness.; EligibilityExceptionDrawer with payer response, PCP assignment, network, referral/auth, confidence, and next action.; ...
11. FE-003 (P1 overlay, P2 checklist runtime, P3 copilot) - Augment MABoardView with AURA/PrimeCareOS overlays on /ma-board: RoomingReadinessGate on Lobby cards: unresolved black-stop blockers before Begin Rooming.; TopOfLicenseTaskStack inside each encounter card/drawer: vitals protocol, repeat BP, med rec, allergies, pharmacy, screenings, forms, vaccines, POC tests, specimens.; HandoffCompletenessRing showing missing MA-to-NP handoff elements before ReadyForProvider.; ...
12. FE-004 (P2/P3) - Augment ClinicianView with AURA/PrimeCareOS overlays on /clinician: NPReadyBriefCard: patient agenda, SBAR, MA outputs, abnormal vitals, unresolved blockers, patient concerns.; ClinicalPrepTimeline showing recent ED/hospital, outside records, abnormal labs, medication discrepancies, and open referrals.; CareGapAgendaPanel with preventive/chronic/AWV/APCM/CCM/TCM/RPM opportunities and source/provenance.; ...
13. FE-005 (P1/P2/P3) - Augment EncounterDetailView with AURA/PrimeCareOS overlays on /encounter/:id: VisitSummaryHeader with patient identity, visit type, provider/MA/pod, readiness, financial clearance, stage timer, and source freshness.; ReadinessDissectionTabs: clinical, financial, operational, patient, revenue, experience.; WorkflowGuardrailPanel that blocks stage transitions when black-stop blockers remain and records authorized waivers.; ...
14. FE-006 (P2/P4) - Augment RoomsView with AURA/PrimeCareOS overlays on /rooms: RTLSConfidenceLayer and LiveClinicMap view mode: patient/staff/assets as confidence-tagged positions when RTLS is connected.; RoomReadinessScore: supplies, equipment, cleanliness, PPE, infection state, schedule need, calibration.; InventoryAndVaccineStrip: stockout risk, expiration warnings, par level, required supplies for upcoming visits.; ...
15. FE-007 (P2/P3) - Augment CheckOutView with AURA/PrimeCareOS overlays on /checkout: ClosureLoopChecklist: follow-up visit, labs, imaging, referral, prescription, patient instructions, portal invite, survey, unresolved tasks.; PaymentAndEstimateReconciliationPanel: due today, collected, payment plan, estimate variance, financial assistance route.; CareManagementEnrollmentPrompt for APCM/CCM/TCM/RPM when eligible and consent not captured.; ...
16. FE-008 (P2/P3) - Augment RevenueCycleView with AURA/PrimeCareOS overlays on /revenue-cycle: RevenueAtRiskWaterfall: unfilled slots, eligibility, auth/referral, POS collections, documentation, coding review, denials, underpayments.; ClaimReadinessScore per case with missing demographic, payer, auth, credentialing, place-of-service, modifier, documentation, and claim-status blockers.; DenialPreventionPanel with likely denial cause, confidence, payer-specific evidence, and required human review.; ...
17. FE-009 (P1/P2/P3) - Augment TasksView with AURA/PrimeCareOS overlays on /tasks: PriorityReasonStack: patient safety, visit timing, revenue at risk, outcome opportunity, SLA, escalation age.; TaskSourceBadge: Readiness, Revenue, Auth, Referral, Room, Agent, Service Recovery, Population Health.; OwnerAndTeamRouting controls: claim, reassign, escalate, defer with reason, bulk rebalance.; ...
18. FE-010 (P3/P4) - Augment AnalyticsView with AURA/PrimeCareOS overlays on /analytics: Executive P&L Cockpit: net revenue, cash collected, expected net revenue, contribution margin, cash forecast.; Revenue Leakage Waterfall and Revenue-at-Risk drilldowns.; Payer Profitability/Payer Burden dashboard.; ...
19. FE-011 (P2/P3) - Augment OfficeManagerDashboard with AURA/PrimeCareOS overlays on /office-manager: ClinicDayControlTower: readiness blockers, revenue blockers, staff blockers, room blockers, patient-experience blockers in one list.; StaffRebalanceBoard with MA/provider/front desk/RCM capacity and suggested owner changes.; NoShowRescuePanel showing late cancellations, waitlist candidates, and slot value recovery.; ...
20. FE-012 (P0/P1/P3) - Augment AdminConsole with AURA/PrimeCareOS overlays on /settings: AURA Module Registry and feature flag matrix.; Rules Studio for payer rules, NP scope/credentialing, visit types, standing orders, service recovery, automation levels.; AI Guardrail Registry: agents, tools, prompts, human-review thresholds, model versions, evals.; ...
