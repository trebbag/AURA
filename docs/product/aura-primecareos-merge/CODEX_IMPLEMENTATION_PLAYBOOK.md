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
