# Flow Frontend Augmentation Specification for the AURA Merge

## Purpose

This document is the implementation guide for adapting the existing Flow frontend to the unified AURA ClinicOS product. It is intentionally screen-specific. The goal is not to replace Flow's working UI, but to layer AURA platform features and PrimeCareOS intelligence onto the screens Flow already uses.

## Current Flow routes that must remain stable

| Route | Flow component | Current purpose |
| --- | --- | --- |
| / | OverviewPage | Role-aware facility overview, pipeline counts, tasks, alerts, rooms, workload. |
| /checkin | CheckInView | Incoming and lobby workflow, manual/walk-in check-in, registration, eligibility, estimate, referral/auth flags. |
| /ma-board | MABoardView | Six-stage live Kanban from Lobby through Optimized, room availability pre-check, safety assist. |
| /clinician | ClinicianView | Provider/MA owner queues for ReadyForProvider and Optimizing with preview panel. |
| /rooms | RoomsView | Live room cards, operational status, Day Start/Day End, issues, holds, turnover. |
| /checkout | CheckOutView | Visit-specific checkout templates, follow-up, education, billing, referrals, orders. |
| /office-manager | OfficeManagerDashboard | Operational dashboard with pipeline, staff/provider metrics, room analytics. |
| /revenue-cycle | RevenueCycleView | Revenue work queues, day close, financial readiness, checkout, coding, Athena handoff. |
| /closeout | CloseoutView | End-of-day unresolved/rollover closeout. |
| /encounter/:id | EncounterDetailView | Core encounter detail, workflow state transitions, rooming/clinician/checkout data, service capture. |
| /analytics | AnalyticsView | Owner analytics for throughput, revenue projection, staff, room capacity, unresolved blockers. |
| /alerts | AlertsView | Active and archived operational alert inbox. |
| /tasks | TasksView | Open/completed assigned task list with notes, acknowledgement, completion. |
| /settings | AdminConsole | Facilities, clinics, users, providers, templates, reasons, assignments, settings. |

## Frontend adaptation principles

- Add before replacing. The first merge pass should add small, testable UI elements to existing screens rather than rewriting screens wholesale.
- Use feature flags for every AURA/PrimeCareOS overlay so Flow can still run in baseline mode.
- Keep Flow's route paths working during the migration even if AURA adds /app/mXX routes later.
- Use shared DTO adapters so existing components can consume enriched AURA data without breaking old mock/live modes.
- Every AI element must show source evidence, confidence, and human accept/override. No hidden or autonomous actions.
- Any component displaying financial, clinical, patient communication, or PHI context must obey role access and minimum-necessary presentation.

## Shared front-end components to build first

| Component | Where it appears | What it does |
| --- | --- | --- |
| AURAContextHeader | Top of every Flow screen | Shows tenant/site, active role, pod/clinic, data freshness, live/degraded mode, integration status, and current operating day. |
| VisitReadinessBadge | Appointment/encounter rows and cards | Composite readiness score with blocking issue count, warning count, owner, SLA, and explanation drawer. |
| FinancialClearanceBadge | Check-in, Today, Revenue, Checkout | Eligibility status, referral/auth status, patient estimate state, copay/balance due, and financial-clearance confidence. |
| RevenueAtRiskChip | Cards, queues, revenue views | Displays estimated dollars at risk and root cause: missing auth, inactive coverage, collection risk, denial risk, underpayment risk. |
| CareGapOpportunityChip | MA, NP, check-in, checkout | Shows actionable preventive, chronic, AWV, TCM, CCM/APCM, vaccine, or value-based care opportunity tied to visit context. |
| NoShowRiskPill | Scheduling, check-in, Today | Low/medium/high risk, reason drivers, recommended reminder cadence, waitlist rescue plan. |
| Patient360Drawer | Global, check-in, tasks, revenue | Operational patient summary without leaving workflow: identity, contact, coverage, balances, appointments, tasks, gaps, referrals, messages. |
| AgentRecommendationPanel | Right sidecar on all role screens | Draft-only recommendations with confidence, source evidence, allowed action buttons, human accept/override, and audit capture. |
| SourceEvidenceChips | All AI, payer, and clinical-prep areas | Displays source system, timestamp, confidence, stale/conflict state, and link to detail. |
| AuditMiniTimeline | Drawers and detail pages | Shows who changed what, why, when, before/after summary, and correlation ID. |
| HumanReviewBanner | High-risk actions | Blocks finalization until authorized reviewer approves low-confidence, clinical, billing, patient-message, or writeback-sensitive actions. |
| ServiceRecoveryBanner | Lobby, check-in, checkout, patient detail | Flags prior complaints, long wait, billing frustration, repeated contacts, language/accessibility needs, and recommended service recovery script. |
| StaffWorkloadMeter | MA, office manager, tasks | Shows current load, task acuity, overdue count, interruptions, emotional load, and rebalance recommendation. |
| PayerRulePopover | Scheduling, check-in, revenue | Explains payer-specific referral, authorization, PCP assignment, estimate, credentialing, and documentation requirements. |
| StaleIntegrationBanner | All data-dependent screens | Prevents unsafe reliance on stale EHR/PM/payer data; distinguishes cached state from verified live state. |
| AutomationLevelBadge | Agent panels and admin rules | Shows whether the action is suggest-only, draft-only, task-create, human-approved writeback, or future governed autopilot. |

## Screen-by-screen Flow augmentation plan

### / - OverviewPage

**AURA modules.** M19 Command Center, M03 Readiness Graph, M04 Work, M22 Intelligence, M23 Copilot

**Keep from Flow.** Keep the facility overview, pipeline stage tiles, room/task/alert counts, role scoping, facility context, and live/degraded state.

**Add these exact elements.**

- AURAContextHeader with tenant, site, role, freshness, integration health, and feature flags.
- Today Command Center metric strip: Visit Readiness avg, Revenue at Risk, Open Care Opportunities, No-show rescue, Staff load.
- Decision Feed panel: top 5 manager/role next-best actions with impact estimate and accept/defer buttons.
- Readiness heatmap by hour/provider and unresolved blocker drilldown.
- Service-line/pod filter and saved views for Front Desk, MA, NP, RCM, Manager.
- Global Patient360Drawer trigger and command palette search.

**Frontend API needs.** `GET /api/aura/today/command-center, GET /api/aura/readiness/summary, GET /api/aura/agents/recommendations?scope=today`

**Events.** `visit.readiness_scored, task.created, revenue.risk_detected, agent.recommendation_shown`

**Phase.** P1 overlay, P2 data-backed summary, P3 agent sidecar

### /checkin - CheckInView

**AURA modules.** M08 FrontDesk, M07 PreVisit, M11 RevCycle, M18 Patient Concierge, M01 Trust

**Keep from Flow.** Keep Flow incoming/lobby split, manual/walk-in intake, clinic/provider/reason selection, eligibility/benefits fields, expected collection fields, referral/auth flags, template-driven check-in forms.

**Add these exact elements.**

- PatientIdentityConfidencePanel with duplicate-risk warning and minimum-necessary identity detail.
- VisitReadinessRibbon above selected incoming/lobby patient: financial, forms, consent, clinical prep, patient readiness, revenue readiness.
- EligibilityExceptionDrawer with payer response, PCP assignment, network, referral/auth, confidence, and next action.
- FinancialScriptAssistant: patient-friendly copay/balance/estimate script, hardship route, complaint escalation.
- DigitalFormsAndConsentsChecklist for registration, HIPAA acknowledgement, comms consent, telehealth consent, care-management consent.
- NoShowRiskPill and ReminderActionMenu on appointment cards.
- ServiceRecoveryBanner for delayed, frustrated, language/accessibility, or prior-complaint patients.
- Patient360Drawer and ConversationMiniTimeline for staff to see open messages/tasks without leaving check-in.

**Frontend API needs.** `GET /api/aura/frontdesk/queue, POST /api/aura/eligibility/check, POST /api/aura/patient-message/draft, GET /api/aura/patients/:id/operational-summary`

**Events.** `patient.arrived, identity.verified, eligibility.checked, financial.estimate_created, patient.form_completed`

**Phase.** P1/P2

### /ma-board - MABoardView

**AURA modules.** M16 Rooming, M19 Command Center, M14 InfectionShield, M02 Flow RTLS, M04 Work

**Keep from Flow.** Keep the six-stage Kanban, active/yellow/red/safety counts, clinic filter, wall mode, encounter cards, room availability pre-check, and Safety Assist modal.

**Add these exact elements.**

- RoomingReadinessGate on Lobby cards: unresolved black-stop blockers before Begin Rooming.
- TopOfLicenseTaskStack inside each encounter card/drawer: vitals protocol, repeat BP, med rec, allergies, pharmacy, screenings, forms, vaccines, POC tests, specimens.
- HandoffCompletenessRing showing missing MA-to-NP handoff elements before ReadyForProvider.
- CareGapOpportunityChips and RevenueAtRiskChip on cards without exposing unnecessary clinical/financial detail to unauthorized users.
- InfectionShieldChip: respiratory risk, room/PPE/cleaning state, equipment contamination queue if applicable.
- MAWorkloadMeter and rebalance suggestions in the header.
- RoomingCopilotSidecar for scripts, checklist explanation, and draft SBAR content with source evidence.

**Frontend API needs.** `GET /api/aura/rooming/board, GET /api/aura/rooming/:encounterId/checklist, POST /api/aura/rooming/:encounterId/handoff-draft`

**Events.** `rooming.started, rooming.task_completed, vital.protocol_required, handoff.draft_generated, rooming.completed`

**Phase.** P1 overlay, P2 checklist runtime, P3 copilot

### /clinician - ClinicianView

**AURA modules.** M17 NP Cockpit, M07 PreVisit, M13 QualityGuard, M15 CareOps, M23 Copilot

**Keep from Flow.** Keep owner selector, ReadyForProvider and Optimizing queues, provider stats, patient preview, Start Visit action, and encounter detail navigation.

**Add these exact elements.**

- NPReadyBriefCard: patient agenda, SBAR, MA outputs, abnormal vitals, unresolved blockers, patient concerns.
- ClinicalPrepTimeline showing recent ED/hospital, outside records, abnormal labs, medication discrepancies, and open referrals.
- CareGapAgendaPanel with preventive/chronic/AWV/APCM/CCM/TCM/RPM opportunities and source/provenance.
- DocumentationIntegrityBanner that reminds about separate documentation needs without coding pressure.
- NPAutonomyAndSupervisionChip: state/scope, collaborating physician/chart review requirements, medical-director escalation.
- PatientExperienceNote: cost concerns, previous complaint, language/accessibility, teach-back prompt.
- CopilotDraftDrawer: draft visit summary/support, no diagnosis/final order/final coding behavior.

**Frontend API needs.** `GET /api/aura/np/queue, GET /api/aura/encounters/:id/np-brief, POST /api/aura/agents/np-handoff/draft`

**Events.** `np.brief_opened, care_gap.presented, supervision.review_required, agent.recommendation_accepted`

**Phase.** P2/P3

### /encounter/:id - EncounterDetailView

**AURA modules.** M03 Visit Readiness Graph, M16 Rooming, M17 NP Cockpit, M11 RevCycle, M23 Copilot, M01 Trust

**Keep from Flow.** Keep Flow status progression, MA-run alternate flow, next-status actions, service capture schemas, templates, revenue case drawer patterns, and unsaved-change guards.

**Add these exact elements.**

- VisitSummaryHeader with patient identity, visit type, provider/MA/pod, readiness, financial clearance, stage timer, and source freshness.
- ReadinessDissectionTabs: clinical, financial, operational, patient, revenue, experience.
- WorkflowGuardrailPanel that blocks stage transitions when black-stop blockers remain and records authorized waivers.
- RoomingActionBoard and FinalHandoffBuilder embedded for MA and NP workflows.
- RevenueIntegrityDrawer: appropriate service capture support, documentation completeness, payer caveats, human review status.
- AuditMiniTimeline and SourceEvidenceChips for every high-impact field and AI output.

**Frontend API needs.** `GET /api/aura/encounters/:id/context, PATCH /api/aura/encounters/:id/readiness-waiver, POST /api/aura/encounters/:id/stage-transition`

**Events.** `encounter.stage_transition_requested, visit.readiness_waived, audit.event_logged, source.conflict_detected`

**Phase.** P1/P2/P3

### /rooms - RoomsView

**AURA modules.** M02 Flow RTLS, M14 InfectionShield, M20 AssetOps, M19 Command Center

**Keep from Flow.** Keep room status model, live cards, timer, current patient, open issue badges, hold behavior, Day Start/Day End, room detail, and checklist flows.

**Add these exact elements.**

- RTLSConfidenceLayer and LiveClinicMap view mode: patient/staff/assets as confidence-tagged positions when RTLS is connected.
- RoomReadinessScore: supplies, equipment, cleanliness, PPE, infection state, schedule need, calibration.
- InventoryAndVaccineStrip: stockout risk, expiration warnings, par level, required supplies for upcoming visits.
- TurnoverPrediction and BottleneckSuggestion panel: next rooms likely to block MA/provider flow.
- EquipmentIssueDrawer with asset history, maintenance, contamination state, and replacement task creation.
- DirectRoomingEligibilityChip for patients who can bypass lobby if policy allows.

**Frontend API needs.** `GET /api/aura/rooms/live-map, GET /api/aura/inventory/room-readiness, POST /api/aura/rooms/:id/issue`

**Events.** `room.state_changed, rtls.location_updated, inventory.stockout_risk, infection.cleaning_completed`

**Phase.** P2/P4

### /checkout - CheckOutView

**AURA modules.** M11 RevCycle, M12 Auth, M15 CareOps, M18 Patient Concierge, M13 QualityGuard

**Keep from Flow.** Keep visit-type checkout templates, follow-up scheduling, education, referrals, billing, prescription/lab/summary tasks, completed checkout tracking.

**Add these exact elements.**

- ClosureLoopChecklist: follow-up visit, labs, imaging, referral, prescription, patient instructions, portal invite, survey, unresolved tasks.
- PaymentAndEstimateReconciliationPanel: due today, collected, payment plan, estimate variance, financial assistance route.
- CareManagementEnrollmentPrompt for APCM/CCM/TCM/RPM when eligible and consent not captured.
- ReferralAuthLaunchPanel: creates referral/auth tasks with due dates and attaches to revenue readiness.
- PatientCommunicationPreview: after-visit reminders, survey, lab timing, follow-up instructions for human approval.
- MissedClosureReason capture when patient leaves without scheduling/payment/referral completion.

**Frontend API needs.** `GET /api/aura/checkout/:encounterId/closure-plan, POST /api/aura/checkout/:encounterId/complete, POST /api/aura/careops/enrollment-draft`

**Events.** `checkout.started, followup.scheduled, payment.collected, care_program.consent_requested, postvisit.task_created`

**Phase.** P2/P3

### /revenue-cycle - RevenueCycleView

**AURA modules.** M11 RevCycle, M12 Auth, M21 Charge Integrity, M33 Value-Based Contract, M23 Copilot

**Keep from Flow.** Keep Flow revenue tabs, work queues, financial readiness draft, checkout collection, coding draft, day close, history, Athena handoff boundary.

**Add these exact elements.**

- RevenueAtRiskWaterfall: unfilled slots, eligibility, auth/referral, POS collections, documentation, coding review, denials, underpayments.
- ClaimReadinessScore per case with missing demographic, payer, auth, credentialing, place-of-service, modifier, documentation, and claim-status blockers.
- DenialPreventionPanel with likely denial cause, confidence, payer-specific evidence, and required human review.
- UnderpaymentVarianceDrawer comparing expected allowed to actual paid with contract terms and appeal/work task.
- PayerBurdenScore card: denial rate, days to pay, admin touches, patient complaints, margin drag.
- AppealDraftWorkbench with source-linked draft and explicit submit-block until human review.

**Frontend API needs.** `GET /api/aura/revenue/command-center, GET /api/aura/claims/readiness, GET /api/aura/payers/:id/variance, POST /api/aura/denials/:id/appeal-draft`

**Events.** `claim.readiness_scored, denial.predicted, underpayment.detected, payer.burden_scored, appeal.draft_created`

**Phase.** P2/P3

### /tasks - TasksView

**AURA modules.** M04 Work, M19 Command Center, M23 Copilot, M29 Excellence

**Keep from Flow.** Keep task list, open/completed tabs, acknowledgement, completion, notes, encounter/room navigation, role-assigned tasks.

**Add these exact elements.**

- PriorityReasonStack: patient safety, visit timing, revenue at risk, outcome opportunity, SLA, escalation age.
- TaskSourceBadge: Readiness, Revenue, Auth, Referral, Room, Agent, Service Recovery, Population Health.
- OwnerAndTeamRouting controls: claim, reassign, escalate, defer with reason, bulk rebalance.
- AgentSuggestedAction drawer with draft message/script, source evidence, confidence, and accept/override.
- WorkloadFairnessPanel: tasks per FTE, acuity mix, overdue count, rework, interruption load.
- Patient360Drawer and EncounterQuickView inside task cards.

**Frontend API needs.** `GET /api/aura/tasks/priority-queue, PATCH /api/aura/tasks/:id/route, POST /api/aura/tasks/:id/agent-draft`

**Events.** `task.prioritized, task.rerouted, task.escalated, agent.draft_created, workload.rebalance_recommended`

**Phase.** P1/P2/P3

### /analytics - AnalyticsView

**AURA modules.** M22 Intelligence, M29 Excellence, M33 Value-Based Contract, M19 Command Center

**Keep from Flow.** Keep Flow owner analytics for throughput, expected charges/reimbursement, staff load, room capacity, unresolved blockers, safe refresh behavior.

**Add these exact elements.**

- Executive P&L Cockpit: net revenue, cash collected, expected net revenue, contribution margin, cash forecast.
- Revenue Leakage Waterfall and Revenue-at-Risk drilldowns.
- Payer Profitability/Payer Burden dashboard.
- Value-Based Opportunity and Quality Forecast panels.
- Staff Workload Fairness and burnout-risk analytics.
- Digital Twin/Simulation tab for schedule, staffing, campaign, room, and payer what-if scenarios.
- Experiment Lab for A/B tests, guardrail metrics, and deployment decisions.

**Frontend API needs.** `GET /api/aura/analytics/executive, GET /api/aura/analytics/payer-profitability, POST /api/aura/simulations/run, POST /api/aura/experiments`

**Events.** `metric.snapshot_created, simulation.run_created, experiment.approved, recommendation.deployed`

**Phase.** P3/P4

### /office-manager - OfficeManagerDashboard

**AURA modules.** M19 Command Center, M04 Work, M02 RTLS, M14 InfectionShield, M29 Excellence

**Keep from Flow.** Keep KPI cards, pipeline summary, provider/staff metrics, charts, room analytics, alerts, and operations drilldown.

**Add these exact elements.**

- ClinicDayControlTower: readiness blockers, revenue blockers, staff blockers, room blockers, patient-experience blockers in one list.
- StaffRebalanceBoard with MA/provider/front desk/RCM capacity and suggested owner changes.
- NoShowRescuePanel showing late cancellations, waitlist candidates, and slot value recovery.
- ServiceRecoveryQueue for unhappy/waiting/frustrated patients.
- AgentDailyHuddleBrief with editable huddle agenda and source-linked recommendations.

**Frontend API needs.** `GET /api/aura/manager/day-brief, GET /api/aura/workload/fairness, POST /api/aura/schedule/rescue-cancellation`

**Events.** `huddle.brief_generated, schedule.slot_recovered, service_recovery.task_created, workload.rebalanced`

**Phase.** P2/P3

### /settings - AdminConsole

**AURA modules.** M00 Admin Studio, M01 Trust, M28 Rules Studio, M24 Govern, M25 Integrate

**Keep from Flow.** Keep Flow admin configuration for facilities, clinics, rooms, reasons, templates, assignments, temporary coverage, users, and operational settings.

**Add these exact elements.**

- AURA Module Registry and feature flag matrix.
- Rules Studio for payer rules, NP scope/credentialing, visit types, standing orders, service recovery, automation levels.
- AI Guardrail Registry: agents, tools, prompts, human-review thresholds, model versions, evals.
- Integration Health Center: EHR/PM, clearinghouse, payer, phone/SMS/email, labs, RTLS, payments, secrets.
- Audit Explorer, access review, break-glass review, consent and communication policy controls.
- Configuration diff/publish/rollback flow with dual approval for high-risk changes.

**Frontend API needs.** `GET /api/aura/admin/modules, POST /api/aura/admin/rules/publish, GET /api/aura/integrations/health, GET /api/aura/audit/search`

**Events.** `configuration.changed, policy.version.approved, feature.flag.changed, integration.health_changed, audit.event_logged`

**Phase.** P0/P1/P3


## TypeScript model additions


```ts
export type ReadinessDimension = 'clinical' | 'financial' | 'operational' | 'patient' | 'revenue' | 'experience';

export type VisitReadinessSummary = {
  score: number;
  status: 'ready' | 'warning' | 'blocked' | 'not_scored';
  dimensions: Record<ReadinessDimension, number>;
  blockers: ReadinessIssueSummary[];
  warnings: ReadinessIssueSummary[];
  revenueAtRiskCents?: number;
  outcomeOpportunityScore?: number;
  lastScoredAt?: string;
  explanation?: string;
};

export type FinancialClearanceSummary = {
  status: 'clear' | 'pending' | 'blocked' | 'not_checked';
  eligibilityStatus: string;
  referralStatus?: string;
  priorAuthStatus?: string;
  estimateAmountCents?: number;
  posDueCents?: number;
  confidence?: number;
  payerRuleSummary?: string;
};

export type CareGapOpportunity = {
  id: string;
  type: 'preventive' | 'chronic' | 'awv' | 'tcm' | 'ccm_apcm' | 'rpm' | 'vaccine' | 'value_based';
  label: string;
  priority: 'low' | 'medium' | 'high';
  source: string;
  actionScope: 'front_desk' | 'ma' | 'np' | 'care_manager' | 'rcm';
  canActNow: boolean;
};

export type AgentRecommendationView = {
  id: string;
  agentName: string;
  recommendationType: string;
  summary: string;
  confidence: number;
  allowedActions: Array<'create_task' | 'draft_message' | 'assign_owner' | 'open_drawer' | 'request_review'>;
  requiresHumanReview: boolean;
  sourceEvidence: SourceEvidence[];
  status: 'shown' | 'accepted' | 'overridden' | 'dismissed';
};

export type AURAEncounterExtension = {
  readiness?: VisitReadinessSummary;
  financialClearance?: FinancialClearanceSummary;
  careGaps?: CareGapOpportunity[];
  patientExperienceFlags?: string[];
  noShowRisk?: { score: number; label: 'low' | 'medium' | 'high'; drivers: string[] };
  agentRecommendations?: AgentRecommendationView[];
  sourceFreshness?: SourceEvidence[];
};
```


## UI migration sequence

- Create packages/ui with the shared components above, using Flow's existing Card, Badge, Dialog/Sheet, Tabs, and toast patterns so the first merge feels native.
- Extend Flow API client with optional AURA facade calls. Calls should fail soft and render feature-flagged placeholders rather than breaking Flow screens.
- Add AURAContextHeader and StaleIntegrationBanner to RootLayout before touching individual screens.
- Add read-only badges to Overview, CheckIn, MA Board, Clinician, Encounter Detail, Checkout, Revenue Cycle, Tasks, and Analytics.
- Add drawers/sidecars after badges are stable: Patient360Drawer, AgentRecommendationPanel, EligibilityExceptionDrawer, CareGapAgendaPanel, RevenueIntegrityDrawer.
- Add action buttons only after RBAC/ABAC, audit, idempotency, reason codes, human-review gates, and tests exist.
- Port screens to AURA Next routes one at a time, leaving the Vite route intact until visual and end-to-end parity passes.

## Frontend testing requirements

- Baseline Flow regression: all existing Flow routes still render and workflow actions work with synthetic data.
- Feature-flag off: the app looks and behaves like Flow baseline.
- Feature-flag on: AURA overlays appear without breaking core Flow actions.
- Permission tests: unauthorized users see non-PHI denial state and do not receive restricted badges/drawers.
- Stale integration tests: high-risk actions disable when data freshness is stale.
- Agent sidecar tests: recommendations show confidence/source/human decision controls and do not auto-act.
- Visual tests: cards do not overflow when badges, chips, and sidecars are present.
- Accessibility tests: keyboard navigation, screen-reader labels, color-independent statuses, reduced-motion handling.