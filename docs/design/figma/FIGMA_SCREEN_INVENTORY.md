# Figma Screen Inventory

Status: Active Figma baseline

This inventory covers all M00-M35 modules and their five source-backed routes. Priority indicates design sequencing, not implementation or runtime readiness.

## M07 — AURA PreVisit: Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine

- Priority: P0
- Phase: Phase 1 - Core clinic day and pre-visit operations
- Primary user personas: MA, scheduler, eligibility specialist, auth coordinator, RN, CHW, pharmacy tech, quality analyst, NP, flow captain
- Screen purpose: Pre-Visit Command Center supports Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: PreVisitPlan, ChartScrub, HuddleItem, ReadinessLock, HandoffPacket, VisitPrepTask, PreVisitDefect
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M07-S01 | /app/m07/pre-visit-command-center | Pre-Visit Command Center | command-center | Design product-first workflow state with secondary developer traceability. |
| M07-S02 | /app/m07/day-before-scrub-board | Day-before scrub board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M07-S03 | /app/m07/huddle-board | Huddle board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M07-S04 | /app/m07/readiness-lock-console | Readiness lock console | command-center | Design product-first workflow state with secondary developer traceability. |
| M07-S05 | /app/m07/np-handoff-builder | NP handoff builder | authoring | Design product-first workflow state with secondary developer traceability. |

## M08 — AURA FrontDesk: Registration, Patient Identity, Consent, and Front Desk Readiness

- Priority: P0
- Phase: Phase 1 - Core clinic day and pre-visit operations
- Primary user personas: front desk, registration specialist, financial counselor, patient, caregiver, flow captain
- Screen purpose: Front Desk Cockpit supports Registration, Patient Identity, Consent, and Front Desk Readiness with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: RegistrationPacket, IdentityVerification, DemographicUpdate, ConsentStatus, CheckInEvent, FrontDeskException
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M08-S01 | /app/m08/front-desk-cockpit | Front Desk Cockpit | command-center | Design product-first workflow state with secondary developer traceability. |
| M08-S02 | /app/m08/identity-verification-panel | Identity verification panel | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M08-S03 | /app/m08/eligibility-exception-drawer | Eligibility exception drawer | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M08-S04 | /app/m08/financial-script-assistant | Financial script assistant | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M08-S05 | /app/m08/check-in-queue | Check-in queue | work-queue | Design product-first workflow state with secondary developer traceability. |

## M16 — AURA Rooming: Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff

- Priority: P0
- Phase: Phase 1 - Core clinic day and pre-visit operations
- Primary user personas: MA, RN, NP, patient, flow captain
- Screen purpose: MA Rooming Cockpit supports Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: RoomingSession, VitalSet, ScreeningResult, StandingOrderAction, TelehealthPreRooming, NpHandoff
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M16-S01 | /app/m16/ma-rooming-cockpit | MA Rooming Cockpit | command-center | Design product-first workflow state with secondary developer traceability. |
| M16-S02 | /app/m16/telehealth-pre-rooming-panel | Telehealth pre-rooming panel | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M16-S03 | /app/m16/vitals-protocol-assistant | Vitals protocol assistant | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M16-S04 | /app/m16/standing-order-panel | Standing order panel | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M16-S05 | /app/m16/final-handoff-screen | Final handoff screen | operational-screen | Design product-first workflow state with secondary developer traceability. |

## M17 — AURA NP Cockpit: NP Decision Cockpit and Encounter Support

- Priority: P0
- Phase: Phase 1 - Core clinic day and pre-visit operations
- Primary user personas: autonomous NP owner, non-autonomous NP, medical director, collaborating physician, MA
- Screen purpose: NP Decision Cockpit supports NP Decision Cockpit and Encounter Support with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: NpDecisionView, EncounterSupportPrompt, SupervisionPolicy, ChartReviewCase, MedicalDirectorReview, DecisionTrace
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M17-S01 | /app/m17/np-decision-cockpit | NP Decision Cockpit | command-center | Design product-first workflow state with secondary developer traceability. |
| M17-S02 | /app/m17/clinical-agenda-panel | Clinical agenda panel | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M17-S03 | /app/m17/decision-required-list | Decision-required list | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M17-S04 | /app/m17/source-linked-handoff-viewer | Source-linked handoff viewer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M17-S05 | /app/m17/supervision-review-queue | Supervision review queue | work-queue | Design product-first workflow state with secondary developer traceability. |

## M04 — AURA Work: Event Fabric, Workflow Engine, Task Orchestration, and Work Queues

- Priority: P0
- Phase: Phase 1 - Core clinic day and pre-visit operations
- Primary user personas: all staff, flow captain, operations manager, IT admin
- Screen purpose: Work queue board supports Event Fabric, Workflow Engine, Task Orchestration, and Work Queues with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: WorkflowDefinition, WorkflowRun, Task, Queue, SlaPolicy, EscalationRule, TaskAssignment, TaskOutcome
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M04-S01 | /app/m04/work-queue-board | Work queue board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M04-S02 | /app/m04/task-sla-heatmap | Task SLA heatmap | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M04-S03 | /app/m04/workflow-run-inspector | Workflow run inspector | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M04-S04 | /app/m04/escalation-chain-viewer | Escalation chain viewer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M04-S05 | /app/m04/temporal-execution-trace | Temporal execution trace | operational-screen | Design product-first workflow state with secondary developer traceability. |

## M03 — AURA Readiness Graph: Visit Readiness Graph and Shared Encounter State

- Priority: P0
- Phase: Phase 1 - Core clinic day and pre-visit operations
- Primary user personas: all care team roles, NP, flow captain, implementation analyst
- Screen purpose: Visit Readiness Graph canvas supports Visit Readiness Graph and Shared Encounter State with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: VisitGraph, ReadinessScore, ReadinessDomain, BlockingIssue, SourceLink, ConfidenceScore, DecisionNeeded
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M03-S01 | /app/m03/visit-readiness-graph-canvas | Visit Readiness Graph canvas | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M03-S02 | /app/m03/score-dissection-drawer | Score dissection drawer | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M03-S03 | /app/m03/patient-state-timeline | Patient-state timeline | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M03-S04 | /app/m03/stop-warning-logic-panel | Stop/warning logic panel | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M03-S05 | /app/m03/cross-module-dependency-view | Cross-module dependency view | operational-screen | Design product-first workflow state with secondary developer traceability. |

## M05 — AURA Panel: Panel Intelligence and Proactive Outreach Engine

- Priority: P1
- Phase: Phase 1 - Core clinic day and pre-visit operations
- Primary user personas: population health analyst, outreach specialist, NP, medical director, value-based care manager
- Screen purpose: Panel risk registry supports Panel Intelligence and Proactive Outreach Engine with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: PanelPatient, RiskTier, OutreachCampaign, OutreachAttempt, RecallReason, Barrier, CampaignOutcome
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M05-S01 | /app/m05/panel-risk-registry | Panel risk registry | work-queue | Design product-first workflow state with secondary developer traceability. |
| M05-S02 | /app/m05/outreach-campaign-builder | Outreach campaign builder | authoring | Design product-first workflow state with secondary developer traceability. |
| M05-S03 | /app/m05/recall-gap-board | Recall gap board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M05-S04 | /app/m05/no-show-risk-segmenter | No-show risk segmenter | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M05-S05 | /app/m05/value-based-opportunity-explorer | Value-based opportunity explorer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |

## M06 — AURA Access: Scheduling, Access, Visit-Type Optimization, and Capacity Design

- Priority: P1
- Phase: Phase 1 - Core clinic day and pre-visit operations
- Primary user personas: scheduler, front desk, flow captain, NP, operations manager
- Screen purpose: Smart schedule board supports Scheduling, Access, Visit-Type Optimization, and Capacity Design with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: ScheduleTemplate, AppointmentRequest, VisitTypeDecision, Slot, CapacityBlock, ContinuityRule, ScheduleRisk
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M06-S01 | /app/m06/smart-schedule-board | Smart schedule board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M06-S02 | /app/m06/capacity-simulator | Capacity simulator | simulation | Design product-first workflow state with secondary developer traceability. |
| M06-S03 | /app/m06/visit-type-classifier | Visit type classifier | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M06-S04 | /app/m06/slot-template-studio | Slot template studio | authoring | Design product-first workflow state with secondary developer traceability. |
| M06-S05 | /app/m06/provider-ma-continuity-map | Provider/MA continuity map | analysis-viewer | Design product-first workflow state with secondary developer traceability. |

## M09 — AURA Records: Records, HIE, ADT, Diagnostics, and External Data Retrieval

- Priority: P1
- Phase: Phase 1 - Core clinic day and pre-visit operations
- Primary user personas: records coordinator, MA, RN, NP, quality analyst, risk documentation specialist
- Screen purpose: Records retrieval workbench supports Records, HIE, ADT, Diagnostics, and External Data Retrieval with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: ExternalRecordRequest, DocumentReferenceIndex, AdtEvent, DiagnosticResult, MissingRecordTask, SourceSummary
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M09-S01 | /app/m09/records-retrieval-workbench | Records retrieval workbench | work-queue | Design product-first workflow state with secondary developer traceability. |
| M09-S02 | /app/m09/adt-event-feed | ADT event feed | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M09-S03 | /app/m09/outside-document-summarizer | Outside-document summarizer | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M09-S04 | /app/m09/missing-data-queue | Missing data queue | work-queue | Design product-first workflow state with secondary developer traceability. |
| M09-S05 | /app/m09/source-provenance-viewer | Source provenance viewer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |

## M10 — AURA Medication Sentinel: Medication and Pharmacy Intelligence

- Priority: P1
- Phase: Phase 1 - Core clinic day and pre-visit operations
- Primary user personas: pharmacy technician, pharmacist, MA, RN, NP, quality analyst
- Screen purpose: Medication review workbench supports Medication Sentinel and Pharmacy Intelligence with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: MedicationProfile, MedicationSource, MedDiscrepancy, FillHistory, AdherenceSignal, FormularyCheck, PharmacyTask
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M10-S01 | /app/m10/medication-review-workbench | Medication review workbench | work-queue | Design product-first workflow state with secondary developer traceability. |
| M10-S02 | /app/m10/fill-history-timeline | Fill history timeline | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M10-S03 | /app/m10/formulary-barrier-queue | Formulary barrier queue | work-queue | Design product-first workflow state with secondary developer traceability. |
| M10-S04 | /app/m10/pdmp-workflow-tracker | PDMP workflow tracker | work-queue | Design product-first workflow state with secondary developer traceability. |
| M10-S05 | /app/m10/refill-synchronization-panel | Refill synchronization panel | focused-panel | Design product-first workflow state with secondary developer traceability. |

## M11 — AURA RevCycle: Eligibility, Estimates, Payments, Notices, and Financial Experience

- Priority: P0
- Phase: Phase 2 - Revenue, quality, care-management, and value
- Primary user personas: eligibility specialist, financial counselor, front desk, RCM manager, patient, compliance lead
- Screen purpose: Revenue readiness board supports RevCycle-at-Service: Eligibility, Estimates, Payments, Notices, and Financial Experience with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: EligibilityCheck, BenefitSnapshot, Estimate, GoodFaithEstimate, PaymentIntent, FinancialAssistanceScreen, RcmException
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M11-S01 | /app/m11/revenue-readiness-board | Revenue readiness board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M11-S02 | /app/m11/estimate-gfe-workbench | Estimate/GFE workbench | work-queue | Design product-first workflow state with secondary developer traceability. |
| M11-S03 | /app/m11/patient-responsibility-panel | Patient responsibility panel | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M11-S04 | /app/m11/payment-plan-assistant | Payment-plan assistant | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M11-S05 | /app/m11/financial-assistance-router | Financial-assistance router | operational-screen | Design product-first workflow state with secondary developer traceability. |

## M12 — AURA Auth: Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention

- Priority: P1
- Phase: Phase 2 - Revenue, quality, care-management, and value
- Primary user personas: auth coordinator, referral coordinator, RCM specialist, NP, medical director, coder
- Screen purpose: Payer rules library supports Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: PayerRule, AuthorizationRequest, ReferralRequest, MedicalNecessityCheck, PayerDecision, Appeal, DenialRootCause
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M12-S01 | /app/m12/payer-rules-library | Payer rules library | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M12-S02 | /app/m12/authorization-workbench | Authorization workbench | work-queue | Design product-first workflow state with secondary developer traceability. |
| M12-S03 | /app/m12/referral-tracker | Referral tracker | work-queue | Design product-first workflow state with secondary developer traceability. |
| M12-S04 | /app/m12/medical-necessity-checker | Medical necessity checker | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M12-S05 | /app/m12/denial-prevention-queue | Denial-prevention queue | work-queue | Design product-first workflow state with secondary developer traceability. |

## M13 — AURA QualityGuard: Measure Logic, Care Gaps, Outcomes, and Structured Reporting

- Priority: P0
- Phase: Phase 2 - Revenue, quality, care-management, and value
- Primary user personas: quality analyst, MA, NP, medical director, value-based care manager
- Screen purpose: QualityGuard registry supports QualityGuard: Measure Logic, Care Gaps, Outcomes, and Structured Reporting with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: Measure, MeasureVersion, CareGap, GapClassification, QualityAction, ExclusionEvidence, OutcomeMetric
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M13-S01 | /app/m13/qualityguard-registry | QualityGuard registry | work-queue | Design product-first workflow state with secondary developer traceability. |
| M13-S02 | /app/m13/care-gap-workbench | Care gap workbench | work-queue | Design product-first workflow state with secondary developer traceability. |
| M13-S03 | /app/m13/measure-definition-studio | Measure definition studio | authoring | Design product-first workflow state with secondary developer traceability. |
| M13-S04 | /app/m13/structured-exclusion-panel | Structured exclusion panel | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M13-S05 | /app/m13/outcome-trend-explorer | Outcome trend explorer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |

## M15 — AURA CareOps: Care Management Opportunity Engine for TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN

- Priority: P0
- Phase: Phase 2 - Revenue, quality, care-management, and value
- Primary user personas: RN care manager, MA, CHW, behavioral health manager, pharmacy staff, NP, RCM specialist
- Screen purpose: CareOps eligibility registry supports Care Management Opportunity Engine: TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: CareProgramCandidate, CareProgramEnrollment, ConsentRecord, CarePlan, CareManagementActivity, MonthlyServicePeriod, DuplicateBillingRisk
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M15-S01 | /app/m15/careops-eligibility-registry | CareOps eligibility registry | work-queue | Design product-first workflow state with secondary developer traceability. |
| M15-S02 | /app/m15/tcm-command-flow | TCM command flow | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M15-S03 | /app/m15/ccm-apcm-enrollment-panel | CCM/APCM enrollment panel | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M15-S04 | /app/m15/rpm-device-board | RPM device board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M15-S05 | /app/m15/care-plan-builder | Care plan builder | authoring | Design product-first workflow state with secondary developer traceability. |

## M21 — AURA Charge Integrity: Claim Readiness, Coding Support, Charge Capture, and Denial Learning

- Priority: P1
- Phase: Phase 2 - Revenue, quality, care-management, and value
- Primary user personas: revenue integrity specialist, coder, billing manager, NP, medical director, compliance lead
- Screen purpose: ClaimGuard prebill board supports Charge Integrity, Claim Readiness, Coding Support, and Denial Learning with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: ChargeCandidate, ClaimReadinessScore, DocumentationHold, ModifierPrompt, CodingReview, DenialCase, DenialFix
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M21-S01 | /app/m21/claimguard-prebill-board | ClaimGuard prebill board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M21-S02 | /app/m21/charge-candidate-queue | Charge candidate queue | work-queue | Design product-first workflow state with secondary developer traceability. |
| M21-S03 | /app/m21/documentation-gap-panel | Documentation gap panel | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M21-S04 | /app/m21/risk-adjustment-evidence-viewer | Risk-adjustment evidence viewer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M21-S05 | /app/m21/denial-learning-console | Denial learning console | command-center | Design product-first workflow state with secondary developer traceability. |

## M33 — AURA Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio

- Priority: P1
- Phase: Phase 2 - Revenue, quality, care-management, and value
- Primary user personas: configured by module
- Screen purpose: Value-based contract cockpit supports AURA Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio with tenant-scoped, role-aware front-end controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: ValueBasedContract, AttributionRecord, PayerGapFile, ContractMeasure, RiskEvidence, PerformanceSnapshot, PayerExport
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M33-S01 | /app/m33/value-based-contract-cockpit | Value-based contract cockpit | command-center | Design product-first workflow state with secondary developer traceability. |
| M33-S02 | /app/m33/stars-and-hedis-performance-studio | Stars and HEDIS performance studio | authoring | Design product-first workflow state with secondary developer traceability. |
| M33-S03 | /app/m33/risk-adjustment-review-board | Risk adjustment review board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M33-S04 | /app/m33/payer-attribution-explorer | Payer attribution explorer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M33-S05 | /app/m33/incentive-opportunity-modeler | Incentive opportunity modeler | operational-screen | Design product-first workflow state with secondary developer traceability. |

## M22 — AURA Intelligence: Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence

- Priority: P1
- Phase: Phase 2 - Revenue, quality, care-management, and value
- Primary user personas: executive, medical director, operations manager, quality leader, RCM leader, clinic owner
- Screen purpose: Executive intelligence dashboard supports Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: MetricDefinition, MetricValue, Dashboard, Cohort, Benchmark, EquityStratifier, Insight
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M22-S01 | /app/m22/executive-intelligence-dashboard | Executive intelligence dashboard | command-center | Design product-first workflow state with secondary developer traceability. |
| M22-S02 | /app/m22/quality-revenue-outcomes-cockpit | Quality/revenue/outcomes cockpit | command-center | Design product-first workflow state with secondary developer traceability. |
| M22-S03 | /app/m22/equity-stratification-explorer | Equity stratification explorer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M22-S04 | /app/m22/forecasting-studio | Forecasting studio | authoring | Design product-first workflow state with secondary developer traceability. |
| M22-S05 | /app/m22/metric-drilldown-workbench | Metric drilldown workbench | work-queue | Design product-first workflow state with secondary developer traceability. |

## M19 — AURA Command Center: Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer

- Priority: P1
- Phase: Phase 3 - Flow, infection, assets, and resilience
- Primary user personas: flow captain, clinic manager, MA lead, NP, operations executive
- Screen purpose: Flow Command Center supports Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: FlowSnapshot, DelayPrediction, OptimizationRecommendation, Intervention, StaffLoad, CapacitySimulation
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M19-S01 | /app/m19/flow-command-center | Flow Command Center | command-center | Design product-first workflow state with secondary developer traceability. |
| M19-S02 | /app/m19/dynamic-sequence-optimizer | Dynamic sequence optimizer | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M19-S03 | /app/m19/staff-load-map | Staff load map | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M19-S04 | /app/m19/bottleneck-root-cause-card | Bottleneck root-cause card | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M19-S05 | /app/m19/autopilot-recommendation-queue | Autopilot recommendation queue | work-queue | Design product-first workflow state with secondary developer traceability. |

## M14 — AURA InfectionShield: Outpatient Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools

- Priority: P0
- Phase: Phase 3 - Flow, infection, assets, and resilience
- Primary user personas: MA, flow captain, infection preventionist, EVS/cleaning staff, NP, operations manager
- Screen purpose: InfectionShield room board supports InfectionShield: Outpatient Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: InfectionScreen, PrecautionLevel, RoomCleanState, CleaningTask, PpeRequirement, EquipmentCleanState, ExposureWindow
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M14-S01 | /app/m14/infectionshield-room-board | InfectionShield room board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M14-S02 | /app/m14/ppe-readiness-panel | PPE readiness panel | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M14-S03 | /app/m14/cleaning-task-board | Cleaning task board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M14-S04 | /app/m14/exposure-reconstruction-graph | Exposure reconstruction graph | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M14-S05 | /app/m14/equipment-contamination-queue | Equipment contamination queue | work-queue | Design product-first workflow state with secondary developer traceability. |

## M02 — AURA Flow RTLS: Clinic Digital Twin and RTLS Fusion Engine

- Priority: P2
- Phase: Phase 3 - Flow, infection, assets, and resilience
- Primary user personas: flow captain, MA, NP, front desk, infection-control lead, operations executive
- Screen purpose: Live clinic map supports Clinic Digital Twin and RTLS Fusion Engine with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: RtlsTag, RtlsAnchor, LocationPing, SemanticLocation, RoomState, AssetState, DwellInterval, FlowSignal
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M02-S01 | /app/m02/live-clinic-map | Live clinic map | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M02-S02 | /app/m02/rtls-anchor-health-board | RTLS anchor health board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M02-S03 | /app/m02/location-confidence-timeline | Location confidence timeline | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M02-S04 | /app/m02/asset-proximity-view | Asset proximity view | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M02-S05 | /app/m02/rtls-simulation-console | RTLS simulation console | command-center | Design product-first workflow state with secondary developer traceability. |

## M20 — AURA AssetOps: Rooms, Environmental Services, Equipment, Supplies, and Asset Command

- Priority: P2
- Phase: Phase 3 - Flow, infection, assets, and resilience
- Primary user personas: MA, flow captain, EVS staff, inventory manager, procedure staff, NP
- Screen purpose: Asset command board supports Rooms, Environmental Services, Equipment, Supplies, and Asset Command with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: Room, RoomCapability, Asset, AssetAssignment, SupplyItem, InventoryLevel, MaintenanceTask, EquipmentUseEvent
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M20-S01 | /app/m20/asset-command-board | Asset command board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M20-S02 | /app/m20/supply-par-level-panel | Supply par-level panel | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M20-S03 | /app/m20/evs-turnover-queue | EVS turnover queue | work-queue | Design product-first workflow state with secondary developer traceability. |
| M20-S04 | /app/m20/equipment-cleaning-status | Equipment cleaning status | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M20-S05 | /app/m20/inventory-event-timeline | Inventory event timeline | analysis-viewer | Design product-first workflow state with secondary developer traceability. |

## M35 — AURA Security Operations, Incident Response, Business Continuity, and Downtime Mode

- Priority: P1
- Phase: Phase 3 - Flow, infection, assets, and resilience
- Primary user personas: configured by module
- Screen purpose: Security operations center supports AURA Security Operations, Incident Response, Business Continuity, and Downtime Mode with tenant-scoped, role-aware front-end controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: SecurityIncident, DowntimeEvent, BackupJob, RestoreTest, VulnerabilityFinding, SecretRotation, AuditExport
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M35-S01 | /app/m35/security-operations-center | Security operations center | command-center | Design product-first workflow state with secondary developer traceability. |
| M35-S02 | /app/m35/incident-response-console | Incident response console | command-center | Design product-first workflow state with secondary developer traceability. |
| M35-S03 | /app/m35/downtime-command-board | Downtime command board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M35-S04 | /app/m35/business-continuity-runbook-viewer | Business continuity runbook viewer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M35-S05 | /app/m35/recovery-drill-simulator | Recovery drill simulator | simulation | Design product-first workflow state with secondary developer traceability. |

## M18 — AURA Patient Concierge: Patient Engagement Platform

- Priority: P0
- Phase: Phase 4 - Patient, virtual care, and AI
- Primary user personas: patient, caregiver, front desk, MA, financial counselor, CHW, NP
- Screen purpose: Patient Concierge inbox supports Patient Concierge and Engagement Platform with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: EngagementPreference, MessageThread, FormSession, PatientInstruction, WaitUpdate, DigitalAccessBarrier
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M18-S01 | /app/m18/patient-concierge-inbox | Patient Concierge inbox | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M18-S02 | /app/m18/sms-web-campaign-builder | SMS/web campaign builder | authoring | Design product-first workflow state with secondary developer traceability. |
| M18-S03 | /app/m18/digital-forms-portal | Digital forms portal | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M18-S04 | /app/m18/wayfinding-wait-time-board | Wayfinding/wait-time board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M18-S05 | /app/m18/patient-financial-message-console | Patient financial message console | command-center | Design product-first workflow state with secondary developer traceability. |

## M27 — AURA VirtualCare: Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface

- Priority: P1
- Phase: Phase 4 - Patient, virtual care, and AI
- Primary user personas: patient, MA, NP, RN care manager, RPM coordinator
- Screen purpose: Hybrid care board supports Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: TelehealthSession, VirtualRoomingChecklist, RemoteDevice, DeviceReading, RemoteAlert, HybridVisitConversion
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M27-S01 | /app/m27/hybrid-care-board | Hybrid care board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M27-S02 | /app/m27/telehealth-queue | Telehealth queue | work-queue | Design product-first workflow state with secondary developer traceability. |
| M27-S03 | /app/m27/rpm-rtm-signal-monitor | RPM/RTM signal monitor | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M27-S04 | /app/m27/remote-escalation-panel | Remote escalation panel | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M27-S05 | /app/m27/device-onboarding-workflow | Device onboarding workflow | work-queue | Design product-first workflow state with secondary developer traceability. |

## M23 — AURA Copilot: AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation

- Priority: P0
- Phase: Phase 4 - Patient, virtual care, and AI
- Primary user personas: all staff, AI admin, compliance lead, IT admin, medical director
- Screen purpose: Copilot panel supports AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: AiAgent, PromptTemplate, RagCorpus, ToolCall, AiOutput, HumanReview, ModelEvaluation, AiAuditLog
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M23-S01 | /app/m23/copilot-panel | Copilot panel | focused-panel | Design product-first workflow state with secondary developer traceability. |
| M23-S02 | /app/m23/agent-run-inspector | Agent run inspector | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M23-S03 | /app/m23/prompt-registry | Prompt registry | work-queue | Design product-first workflow state with secondary developer traceability. |
| M23-S04 | /app/m23/tool-approval-queue | Tool approval queue | work-queue | Design product-first workflow state with secondary developer traceability. |
| M23-S05 | /app/m23/rag-source-viewer | RAG source viewer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |

## M24 — AURA Govern: AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence

- Priority: P1
- Phase: Phase 4 - Patient, virtual care, and AI
- Primary user personas: compliance lead, security officer, medical director, AI governance committee, legal counsel, IT admin
- Screen purpose: AI governance console supports AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: ModelCard, AiRiskAssessment, GovernanceReview, ComplianceEvidencePack, RegulatoryBoundary, SafetyIncident
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M24-S01 | /app/m24/ai-governance-console | AI governance console | command-center | Design product-first workflow state with secondary developer traceability. |
| M24-S02 | /app/m24/model-registry | Model registry | work-queue | Design product-first workflow state with secondary developer traceability. |
| M24-S03 | /app/m24/bias-drift-monitor | Bias/drift monitor | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M24-S04 | /app/m24/human-override-audit | Human override audit | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M24-S05 | /app/m24/regulatory-boundary-board | Regulatory boundary board | work-queue | Design product-first workflow state with secondary developer traceability. |

## M00 — AURA Admin Studio: Platform Shell, Tenant Administration, and Configuration Studio

- Priority: P0
- Phase: Phase 5 - Admin, platform, rules, data, integrations, and enterprise
- Primary user personas: enterprise owner, clinic administrator, implementation analyst, compliance lead, IT admin
- Screen purpose: Tenant setup wizard supports Platform Shell, Tenant Administration, and Configuration Studio with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: Tenant, Site, ServiceLine, CarePod, FeatureFlag, ConfigurationProfile, PolicyVersion, RoleBundle
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M00-S01 | /app/m00/tenant-setup-wizard | Tenant setup wizard | authoring | Design product-first workflow state with secondary developer traceability. |
| M00-S02 | /app/m00/feature-flag-matrix | Feature flag matrix | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M00-S03 | /app/m00/rule-pack-publish-flow | Rule-pack publish flow | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M00-S04 | /app/m00/configuration-diff-viewer | Configuration diff viewer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M00-S05 | /app/m00/environment-readiness-board | Environment readiness board | work-queue | Design product-first workflow state with secondary developer traceability. |

## M01 — AURA Trust: Identity, Access, RBAC/ABAC, Consent, and Privacy Enforcement

- Priority: P0
- Phase: Phase 5 - Admin, platform, rules, data, integrations, and enterprise
- Primary user personas: staff user, NP, medical director, compliance lead, security admin, patient/caregiver
- Screen purpose: Role builder supports Identity, Access, RBAC/ABAC, Consent, and Privacy Enforcement with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: User, Role, Permission, AttributePolicy, ConsentArtifact, CaregiverAccess, BreakGlassEvent, AuditLog
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M01-S01 | /app/m01/role-builder | Role builder | authoring | Design product-first workflow state with secondary developer traceability. |
| M01-S02 | /app/m01/entra-group-mapping | Entra group mapping | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M01-S03 | /app/m01/access-review-queue | Access review queue | work-queue | Design product-first workflow state with secondary developer traceability. |
| M01-S04 | /app/m01/break-glass-console | Break-glass console | command-center | Design product-first workflow state with secondary developer traceability. |
| M01-S05 | /app/m01/consent-roi-viewer | Consent/ROI viewer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |

## M25 — AURA Integrate: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries

- Priority: P2
- Phase: Phase 5 - Admin, platform, rules, data, integrations, and enterprise
- Primary user personas: integration engineer, IT admin, implementation analyst, EHR analyst, payer connectivity admin
- Screen purpose: Integration hub supports Integration Hub: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: IntegrationConnection, Adapter, MappingProfile, SyncJob, WebhookSubscription, DeadLetterEvent, IntegrationError
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M25-S01 | /app/m25/integration-hub | Integration hub | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M25-S02 | /app/m25/fhir-mapping-viewer | FHIR mapping viewer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M25-S03 | /app/m25/hl7-v2-feed-monitor | HL7 v2 feed monitor | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M25-S04 | /app/m25/x12-transaction-dashboard | X12 transaction dashboard | command-center | Design product-first workflow state with secondary developer traceability. |
| M25-S05 | /app/m25/rtls-adapter-console | RTLS adapter console | command-center | Design product-first workflow state with secondary developer traceability. |

## M26 — AURA Data: Data Platform, Knowledge Graph, Warehouse, Search, and Retention

- Priority: P2
- Phase: Phase 5 - Admin, platform, rules, data, integrations, and enterprise
- Primary user personas: data engineer, analytics engineer, AI engineer, security officer, compliance lead
- Screen purpose: Data Cloud console supports Data Platform, Knowledge Graph, Warehouse, Search, and Retention with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: CanonicalEntity, GraphNode, GraphEdge, EventEnvelope, DataLineageRecord, RetentionPolicy, SearchIndexRecord
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M26-S01 | /app/m26/data-cloud-console | Data Cloud console | command-center | Design product-first workflow state with secondary developer traceability. |
| M26-S02 | /app/m26/knowledge-graph-explorer | Knowledge graph explorer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M26-S03 | /app/m26/search-vector-admin | Search/vector admin | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M26-S04 | /app/m26/retention-policy-board | Retention policy board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M26-S05 | /app/m26/data-quality-monitor | Data quality monitor | operational-screen | Design product-first workflow state with secondary developer traceability. |

## M28 — AURA Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration

- Priority: P2
- Phase: Phase 5 - Admin, platform, rules, data, integrations, and enterprise
- Primary user personas: implementation analyst, quality analyst, revenue integrity specialist, clinical protocol owner, infection-control lead, IT admin
- Screen purpose: Rules Studio supports Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: RuleSet, Rule, RuleCondition, RuleAction, RuleSimulation, RuleDecisionTrace, ApprovalRecord
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M28-S01 | /app/m28/rules-studio | Rules Studio | authoring | Design product-first workflow state with secondary developer traceability. |
| M28-S02 | /app/m28/standing-order-builder | Standing order builder | authoring | Design product-first workflow state with secondary developer traceability. |
| M28-S03 | /app/m28/payer-rule-editor | Payer rule editor | authoring | Design product-first workflow state with secondary developer traceability. |
| M28-S04 | /app/m28/stop-logic-matrix | Stop logic matrix | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M28-S05 | /app/m28/simulation-test-harness | Simulation test harness | simulation | Design product-first workflow state with secondary developer traceability. |

## M29 — AURA Excellence: Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop

- Priority: P2
- Phase: Phase 5 - Admin, platform, rules, data, integrations, and enterprise
- Primary user personas: clinic owner, medical director, operations manager, quality leader, RCM leader, staff educator, all staff
- Screen purpose: Excellence Loop board supports Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop with tenant-scoped, role-aware controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: Defect, RootCause, ImprovementAction, TrainingModule, Playbook, ReliabilityMetric, ReviewMeeting
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M29-S01 | /app/m29/excellence-loop-board | Excellence Loop board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M29-S02 | /app/m29/defect-log | Defect log | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M29-S03 | /app/m29/training-assignment-tracker | Training assignment tracker | work-queue | Design product-first workflow state with secondary developer traceability. |
| M29-S04 | /app/m29/root-cause-analysis-canvas | Root cause analysis canvas | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M29-S05 | /app/m29/improvement-experiment-tracker | Improvement experiment tracker | work-queue | Design product-first workflow state with secondary developer traceability. |

## M30 — AURA Primary Care Service Playbook Engine

- Priority: P2
- Phase: Phase 5 - Admin, platform, rules, data, integrations, and enterprise
- Primary user personas: configured by module
- Screen purpose: Primary care service playbook home supports AURA Primary Care Service Playbook Engine with tenant-scoped, role-aware front-end controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: ServicePlaybook, ServiceChecklist, ServiceState, PlaybookVersion, ServiceOpportunity, ServiceDefect, PlaybookTestFixture
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M30-S01 | /app/m30/primary-care-service-playbook-home | Primary care service playbook home | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M30-S02 | /app/m30/awv-ippe-playbook-builder | AWV/IPPE playbook builder | authoring | Design product-first workflow state with secondary developer traceability. |
| M30-S03 | /app/m30/tcm-playbook-command-view | TCM playbook command view | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M30-S04 | /app/m30/chronic-disease-follow-up-playbook | Chronic disease follow-up playbook | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M30-S05 | /app/m30/procedure-vaccine-lab-service-guardrail-board | Procedure vaccine lab service guardrail board | work-queue | Design product-first workflow state with secondary developer traceability. |

## M31 — AURA Specialty Pack Framework and Enterprise Multispecialty Expansion

- Priority: P2
- Phase: Phase 5 - Admin, platform, rules, data, integrations, and enterprise
- Primary user personas: configured by module
- Screen purpose: Specialty pack catalog supports AURA Specialty Pack Framework and Enterprise Multispecialty Expansion with tenant-scoped, role-aware front-end controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: SpecialtyPack, SpecialtyWorkflow, SpecialtyRuleBundle, SpecialtyFixture, SpecialtyPackVersion, SpecialtyConfiguration, SpecialtyDeployment
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M31-S01 | /app/m31/specialty-pack-catalog | Specialty pack catalog | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M31-S02 | /app/m31/specialty-workflow-composer | Specialty workflow composer | authoring | Design product-first workflow state with secondary developer traceability. |
| M31-S03 | /app/m31/specialty-ui-pack-previewer | Specialty UI pack previewer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M31-S04 | /app/m31/specialty-metric-and-rcm-mapper | Specialty metric and RCM mapper | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M31-S05 | /app/m31/specialty-deployment-simulator | Specialty deployment simulator | simulation | Design product-first workflow state with secondary developer traceability. |

## M32 — AURA Supervision, Medical Director, Credentialing, and Chart Review Operations

- Priority: P2
- Phase: Phase 5 - Admin, platform, rules, data, integrations, and enterprise
- Primary user personas: configured by module
- Screen purpose: Supervision assignment board supports AURA Supervision, Medical Director, Credentialing, and Chart Review Operations with tenant-scoped, role-aware front-end controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: SupervisionRelationship, ChartReviewQueue, ChartReview, CredentialRecord, CollaborationAgreement, MedicalDirectorReview, ScopePolicy
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M32-S01 | /app/m32/supervision-assignment-board | Supervision assignment board | work-queue | Design product-first workflow state with secondary developer traceability. |
| M32-S02 | /app/m32/chart-review-queue | Chart review queue | work-queue | Design product-first workflow state with secondary developer traceability. |
| M32-S03 | /app/m32/medical-director-oversight-console | Medical director oversight console | command-center | Design product-first workflow state with secondary developer traceability. |
| M32-S04 | /app/m32/credentialing-and-payer-enrollment-tracker | Credentialing and payer enrollment tracker | work-queue | Design product-first workflow state with secondary developer traceability. |
| M32-S05 | /app/m32/scope-policy-matrix | Scope policy matrix | operational-screen | Design product-first workflow state with secondary developer traceability. |

## M34 — AURA Developer Platform, SDK, Internal Tools, and Codex Build Harness

- Priority: P2
- Phase: Phase 5 - Admin, platform, rules, data, integrations, and enterprise
- Primary user personas: configured by module
- Screen purpose: Developer portal home supports AURA Developer Platform, SDK, Internal Tools, and Codex Build Harness with tenant-scoped, role-aware front-end controls.
- Essential components: AuraAppShell, TopContextBar, ModuleRouteNav, product cards, status chips, detail drawer, source trace drawer, disabled runtime action rail
- Core data objects displayed: DeveloperSandbox, FixturePatient, SchemaRegistryEntry, ContractArtifact, SdkBuild, EventReplayJob, CodexTaskRun
- State variants Figma must design: loading, empty, ready, filtered-empty, error, stale-source, permission-denied, human-review-required, black-stop, offline-degraded, synthetic-demo

| Screen ID | Route | Screen name | Archetype | Design notes |
|---|---|---|---|---|
| M34-S01 | /app/m34/developer-portal-home | Developer portal home | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M34-S02 | /app/m34/sdk-explorer | SDK explorer | analysis-viewer | Design product-first workflow state with secondary developer traceability. |
| M34-S03 | /app/m34/api-key-and-environment-console | API key and environment console | command-center | Design product-first workflow state with secondary developer traceability. |
| M34-S04 | /app/m34/sandbox-data-seeder | Sandbox data seeder | operational-screen | Design product-first workflow state with secondary developer traceability. |
| M34-S05 | /app/m34/codex-build-harness-dashboard | Codex build harness dashboard | command-center | Design product-first workflow state with secondary developer traceability. |
