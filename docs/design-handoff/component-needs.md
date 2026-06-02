<!-- Generated design handoff from current static shell catalogs and source-trace metadata. Do not treat these docs as runtime behavior authority. -->
# AURA ClinicOS Design Handoff Component Needs

Generated: 2026-05-21

## Current Component Reality

The current web app exposes a complete 36-module synthetic product UI layer with source traceability preserved in secondary drawers and review panels. Component names in the shell catalogs still describe the intended reusable UI vocabulary, but the active design target is no longer a static shell inventory. Designers should preserve source-trace vocabulary and disabled-behavior boundaries while consolidating the product UI primitives into a coherent AURA ClinicOS design system.

## Existing Component Registry Items

Registry prop names are intentionally not repeated here because several source components include future sensitive identifiers or live callback inputs. Designers should use non-sensitive labels and fixture values only; implementation teams must consult the source registry and backend contracts before activating any prop.

| Component | Category | Description | Design Input Boundary |
|---|---|---|---|
| AppShell | unspecified | Provides global navigation, tenant/site context, role-aware menus, search, alerts, help, and session status. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |
| ContextHeader | unspecified | Shows selected site, date, service line, patient or visit context, readiness color, and high-risk blockers. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |
| CommandPalette | unspecified | Allows keyboard-first search and navigation across patients, visits, tasks, queues, rules, screens, and help content. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |
| ReadinessScoreBadge | unspecified | Displays green/yellow/red/black readiness state with dissectible domain score contributions. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |
| WorkQueueBoard | unspecified | Displays tasks by status, owner, SLA, role, patient, visit, priority, and escalation state. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |
| DetailDrawer | unspecified | Provides contextual drill-down without losing the user’s place in a board or dashboard. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |
| ApprovalPanel | unspecified | Captures human-in-the-loop decisions, approvals, rejections, override reasons, and evidence links. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |
| CopilotSidecar | unspecified | Offers AI-drafted summaries, suggested next actions, message drafts, payer-policy summaries, and explanation of screen state. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |
| SourceProvenanceChip | unspecified | Shows origin, timestamp, reliability, document link, and recency of data used in a field or recommendation. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |
| StopLogicBanner | unspecified | Displays hard stops, warnings, exceptions, and configurable stop logic outcomes. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |
| PatientMessageComposer | unspecified | Composes SMS/web/portal-friendly messages for reminders, forms, estimates, wayfinding, wait updates, and financial navigation. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |
| Timeline | unspecified | Shows longitudinal event history for patient, visit, task, authorization, medication, room, device, or workflow state. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |
| SpatialMap | unspecified | Renders RTLS-enabled rooms, patients, staff roles, equipment, cleaning states, and flow bottlenecks. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |
| MetricTile | unspecified | Displays executive and operational metrics with thresholds, trend, owner, and drilldown. | Use synthetic labels, counts, source IDs, and disabled-state metadata only; do not expose implementation prop names in Figma. |

## Component Names Referenced By Current Shells

| Component Name | Screen Count |
|---|---:|
| ActionPanel | 129 |
| AppShell | 180 |
| ApprovalPanel | 9 |
| AuditTrail | 124 |
| CommandCenterGrid | 14 |
| CommandPalette | 5 |
| ContextHeader | 180 |
| CopilotSidecar | 41 |
| DetailDrawer | 163 |
| DiffViewer | 18 |
| FilterBar | 96 |
| GraphCanvas | 2 |
| Heatmap | 2 |
| MetricTile | 11 |
| PublishApprovalPanel | 14 |
| SavedViewSelector | 96 |
| ScenarioPanel | 4 |
| SimulationCanvas | 4 |
| SimulationPreview | 2 |
| SourceProvenanceChip | 180 |
| Stepper | 14 |
| StopLogicBanner | 179 |
| TelemetryBoundary | 60 |
| Timeline | 18 |
| Timeline/Graph/Map/TrendCanvas | 4 |
| ValidationPanel | 20 |
| WorkQueueBoard | 115 |

## Reusable Components The UI Likely Needs

- App shell and module navigation: persistent app frame, module switcher, route index, breadcrumbs, and safe unknown-route state.
- Context headers: module ID, screen ID, route, source status, disabled behavior flag, tenant/site label, and review status.
- Work queues and boards: queue columns, row density controls, filters, selected-item panel, owner/status chips, due/status labels, and empty-state guidance.
- Metric cards and summary tiles: synthetic count labels, source-backed status labels, disabled drilldown affordances, and trend placeholders that do not imply live analytics.
- Tables and registries: sortable-looking but non-executing layouts for operation references, event references, RBAC labels, test IDs, and source artifacts.
- Detail drawers and side panels: source provenance, selected synthetic item metadata, disabled action list, audit visibility placeholder, and human-review notes.
- Forms, wizards, and studios: disabled form fields, validation-message placement, future submit/review controls, and source-backed field labels only.
- Badges and chips: module ID, screen ID, source-backed, synthetic-only, disabled, human-review-required, metadata-only, no-PHI, no-audit-persistence.
- Alerts and banners: disabled runtime boundary, permission-denied placeholder, future SPEC_GAP required, source-stale, validation-blocked, healthcare-safety warning.
- Modals/dialogs: future confirmation and review dialogs as non-executing design states; no destructive or clinical/billing finalization flows.
- Audit and provenance panels: audit reference is `not_persisted` in mock data; show source references and future audit labels without implying storage.
- Responsive containers: dense desktop split panes, tablet stacked panels, mobile priority summary with drill-in detail pattern.

## Components That Should Be Created Or Hardened In Design

- A universal `SyntheticModeBoundaryBanner` for all synthetic product UI pages.
- A `SourceTracePanel` or `DevTraceDrawer` that consistently lists module ID, screen ID, route, operation refs, event refs, RBAC labels, and test refs after primary product content.
- A `DisabledActionButton` pattern with tooltip/help text explaining future human-review requirements.
- A `SyntheticDataBadge` and `NoPhiFixtureNotice` for all mock data.
- A `SafeUnknownRouteState` for missing route/screen IDs.
- A `RoleRequirementSummary` that displays role labels without enforcing permissions.
- A `HealthcareSafetyReviewBanner` for clinical, billing, infection-control, payer, AI, and writeback-sensitive surfaces.
- A `ResponsiveOperationalBoard` pattern for command center, work queue, scheduling, rooming, and capacity pages.
- A `ReviewEvidencePackPanel` for governance, CI, static QA, contract, and runtime-readiness screens.

## Synthetic Full-Module Design System Consolidation

The design system should now converge the completed 36-module synthetic UI around these canonical primitives:

- `AuraProductShell`: product frame, module context, synthetic-mode status, and navigation container.
- `ModuleRouteNav`: cross-module route tabs with current-route state, 44px targets, mobile horizontal scrolling, and wrapped tab labels.
- `DevTraceDrawer`: secondary source traceability, source artifacts, disabled runtime flags, and test references.
- `StatusChip`: compact operational state, owner, source, mode, disabled-action, and review labels.
- `ReadinessBadge`: green/yellow/red/black readiness or risk labels.
- `PatientVisitCard` and module-specific work object cards: selected/unselected object surfaces.
- `TaskDrawer` and selected-detail drawers: local synthetic review context without persistence.
- `ReadinessBreakdown`: domain score or risk-dissection presentation.
- `DisabledActionRail`: visible high-risk actions that remain non-executable.
- `LocalActionLog`: synthetic local state transition trace, not audit persistence.

The preferred marker convention is documented in `docs/design-handoff/design-system-consolidation.md` and should be preserved in future smoke coverage.

## Implemented Synthetic Slice Components To Preserve

The current M07-to-M17 implementation adds concrete component patterns that a designer should treat as product-review scaffolding, not final visual design:

- `PreVisitContextHeader`: source IDs, selected synthetic visit, owner role label, audit reference, and disabled-runtime message.
- `ReadinessSummaryTiles`: synthetic counts and readiness labels only.
- `SyntheticWorkQueue`: local status filters, selected task row, selected visit detail, and non-persistent state.
- `SourceTracePanel`: route, operation, event, RBAC/test, source-reference, and safety-boundary labels.
- `DisabledActionRail`: disabled completion, assignment, escalation, lock, publish, writeback, audit, message, acknowledge, finalize, event, and workflow controls.
- `DraftHandoffPreview`: staff-completed prep versus NP-needed review labels, with no clinical free text or AI output.
- `SyntheticHandoffBridge`: read-only M16/M17 receiver/viewer for the M07 draft handoff, with local selection only.
## Additional M16/M17 Synthetic Workbench Components

The current M16/M17 implementation adds two more concrete component patterns:

- `M16RoomingWorkbenchClient`: synthetic rooming workbench renderer for M16-S01 through M16-S04, with selected visit cards, rooming section cards, source trace, static source detail, and disabled rooming action rail. It must not be designed as live rooming completion.
- `M17NpCockpitClient`: read-only NP cockpit renderer for M17-S01 through M17-S03 and M17-S05, with selected visit cards, cockpit section cards, source trace, static source detail, and disabled NP action rail. It must not be designed as clinical decision support.

Design components still needed before production UI work:

- `SyntheticVisitSelector`: selected row state, keyboard focus, and non-persistent local state messaging.
- `RoomingSafetyBoundaryPanel`: explicit "no vitals, no screening, no orders, no rooming completion" boundary.
- `NpCockpitSafetyBoundaryPanel`: explicit "no diagnosis, no orders, no coding, no chart-review completion" boundary.
- `ReadOnlyClinicalOperationsCard`: label-only cards for agenda, decision-needed, readiness, and supervision sections.

## First Workflow Component Pattern

The fifteen-route M07/M16/M17 workflow adds a shared `SyntheticClinicWorkflowRail` component pattern:

- Founder milestone status: three compact milestone cards for stabilized baseline, design/Figma readiness, and first synthetic workflow.
- Route rail: fifteen source-backed route links grouped implicitly by M07, M16, and M17 sequence.
- Current context: selected synthetic visit label, active phase, screen ID, and route ID.
- Boundary note: explicit non-executable language for no persistence, no APIs, no RBAC enforcement, no audit persistence, no workflow routing, no writeback, no patient messaging, no AI, no clinical behavior, and no billing behavior.

Designers should convert this into a polished navigation/workflow-progress component without making it look like executable task routing or persisted workflow state.

## Ordered Product UI Finalization Components

The M04 product pass adds a synthetic Work orchestration visibility surface that should now be included in the design system direction:

- `M04WorkOrchestrationClient`: renderer for M04-S01 through M04-S05 with task cards, queue board, selected task detail, SLA/escalation/trace labels, state pack, source trace drawer, and disabled Work action rail.
- `SyntheticTaskSelector`: non-persistent local selection for synthetic Work items.
- `WorkQueuePanel`: product-facing queue view for owner, due-window, readiness, SLA, dependency, and source-status labels only.
- `WorkTracePanel`: Temporal-style or workflow-run trace labels without workers, replay, dead-letter, event fabric, or workflow execution.
- `DisabledWorkActionRail`: disabled claim, assign, complete, escalate, event, dead-letter, replay, audit, message, and writeback controls.

Designers should treat M07, M08, M16, M17, M04, and M03 as a thirty-route ordered product finalization sequence. M04 should feel like operations command visibility, not a developer source-trace shell, while preserving traceability in a secondary drawer.

## M11 RevCycle Product Components

The M11 product pass adds revenue-readiness specific component needs to the existing AURA product UI system:

- `M11RevCycleProductClient`: renderer for M11-S01 through M11-S05 with revenue cards, filters, readiness distribution, selected revenue detail, route-specific workbench panels, disabled RevCycle action rail, local action log, and secondary source trace.
- `RevenueReadinessCard`: synthetic visit/revenue card showing time, visit type, readiness, revenue lane, owner, NP, eligibility, estimate/GFE, responsibility, assistance, and audit reference labels.
- `RevenueEvidenceDrawer`: selected revenue detail with eligibility, benefit, estimate, GFE, responsibility, and assistance evidence rows plus local review buttons.
- `RevenueLaneDistribution`: green/yellow/red/black readiness distribution and revenue lane counts.
- `EstimateGfeWorkbenchPanel`: draft readiness panel for estimate/GFE labels without calculation or generation.
- `PatientResponsibilityBoundaryPanel`: respectful financial-experience panel that must not look like collections pressure or denial workflow.
- `PaymentPlanBoundaryPanel`: draft-only payment-plan review panel with human-approval labels and disabled execution.
- `AssistanceRoutingContextPanel`: financial-assistance context panel with disabled routing, approval, messaging, and writeback controls.

Designers should keep the RevCycle screen commercial and operational, but not imply live payer calls, payment collection, claim submission, charge/code finalization, collections pressure, denial of care, or persisted financial workflow state.

## M12 Auth Product Components

The M12 product pass adds payer/auth-readiness specific component needs to the existing AURA product UI system:

- `M12AuthProductClient`: renderer for M12-S01 through M12-S05 with Auth cards, filters, readiness distribution, selected Auth detail, route-specific workbench panels, disabled Auth action rail, local action log, and secondary source trace.
- `AuthReadinessCard`: synthetic visit/Auth card showing time, visit type, readiness, Auth lane, owner, NP, payer-rule source status, authorization readiness, referral status, medical-necessity boundary, denial-prevention watch, and audit reference labels.
- `AuthEvidenceDrawer`: selected Auth detail with payer rule, authorization, referral, medical-necessity, and denial-prevention evidence rows plus local review buttons.
- `AuthLaneDistribution`: green/yellow/red/black readiness distribution and Auth lane counts.
- `PayerRulesLibraryPanel`: source-freshness and visit-type dependency panel without rule evaluation or publishing.
- `AuthorizationWorkbenchPanel`: packet-readiness panel without submission or payer decision ingestion.
- `ReferralTrackerPanel`: referral context panel without routing, payer calls, or writeback.
- `MedicalNecessityBoundaryPanel`: evidence-readiness panel that must not look like a medical-necessity determination engine.
- `DenialPreventionWatchPanel`: watchlist panel that must not imply denial decisioning, appeal behavior, claim behavior, or denial of care.

Designers should keep the Auth screen commercially useful and operational, but not imply live payer calls, authorization submission, referral routing, medical-necessity determination, denial decisioning, claim execution, care denial, audit persistence, or persisted payer workflow state.

## M13 QualityGuard Product Components

The M13 product pass adds quality-readiness specific component needs to the existing AURA product UI system:

- `M13QualityGuardProductClient`: renderer for M13-S01 through M13-S05 with quality cards, filters, readiness distribution, selected quality detail, route-specific workbench panels, disabled QualityGuard action rail, local action log, and secondary source trace.
- `QualityReadinessCard`: synthetic visit/quality card showing time, visit type, readiness, quality lane, owner, NP, measure context, care-gap review, exclusion placeholder, trend label, source status, and audit reference labels.
- `QualityEvidenceDrawer`: selected quality detail with measure, care-gap, exclusion, trend, and source evidence rows plus local review buttons.
- `QualityLaneDistribution`: green/yellow/red/black readiness distribution and quality lane counts.
- `QualityRegistryPanel`: measure/care-gap/exclusion/trend registry panel without evaluation, classification, closure, outreach, or reporting.
- `CareGapReviewPanel`: source-label and dependency panel that must not look like a gap-closing engine.
- `MeasureDefinitionBoundaryPanel`: draft-boundary panel without simulation, publishing, score calculation, or report generation.
- `StructuredExclusionBoundaryPanel`: placeholder review panel without exclusion or declination recording.
- `OutcomeTrendScaffoldPanel`: trend source panel without metric refresh, score calculation, export, or submitted report behavior.

Designers should keep the QualityGuard screen operational and review-oriented, but not imply live measure evaluation, care-gap classification, care-gap closure, exclusion recording, declination recording, quality score calculation, report submission, outreach, clinical appropriateness determination, audit persistence, or persisted quality workflow state.

## M15 CareOps Product Components

The M15 product pass adds care-management readiness specific component needs to the existing AURA product UI system:

- `M15CareOpsProductClient`: renderer for M15-S01 through M15-S05 with CareOps cards, filters, readiness distribution, selected CareOps detail, route-specific workbench panels, disabled CareOps action rail, local action log, and secondary source trace.
- `CareOpsReadinessCard`: synthetic patient/CareOps card showing time, service mix, readiness, CareOps lane, owner, NP, program opportunity, consent readiness, care-plan draft, monthly activity boundary, duplicate billing review, and audit reference labels.
- `CareOpsEvidenceDrawer`: selected CareOps detail with program, consent, care-plan, monthly activity, duplicate billing, and source evidence rows plus local review buttons.
- `CareOpsLaneDistribution`: green/yellow/red/black readiness distribution and CareOps lane counts.
- `CareOpsOpportunityRegistryPanel`: opportunity review panel without eligibility detection, enrollment activation, consent capture, outreach, or billing readiness.
- `TcmContinuityPanel`: transition review panel without TCM workflow start, outreach, scheduling, medication review completion, or persistence.
- `EnrollmentBoundaryPanel`: CCM/APCM enrollment-readiness panel without enrollment, program activation, care-plan approval, consent capture, or messaging.
- `RpmDeviceReadinessPanel`: device-readiness panel without assignment, monitoring, transmission ingestion, alert routing, or time tracking.
- `CarePlanDraftBoundaryPanel`: draft care-plan panel without creation, approval, publication, writeback, or monthly service-period opening.

Designers should keep the CareOps screen operational and support-oriented, but not imply live eligibility detection, enrollment activation, consent capture, care-plan creation or approval, monthly activity tracking, billing readiness calculation, TCM workflow start, RPM device assignment, outreach, audit persistence, or persisted care-management workflow state.

## M21 Charge Integrity Product Components

The M21 product pass adds charge-integrity specific component needs to the existing AURA product UI system:

- `M21ChargeIntegrityProductClient`: renderer for M21-S01 through M21-S05 with Charge Integrity cards, filters, readiness distribution, selected review detail, route-specific workbench panels, disabled Charge Integrity action rail, local action log, and secondary source trace.
- `ChargeIntegrityReviewCard`: synthetic patient/charge review card showing time, review type, readiness, lane, owner, candidate source, documentation support, coding boundary, medical-necessity boundary, risk-evidence boundary, payer submission boundary, and audit reference labels.
- `ChargeIntegrityEvidenceDrawer`: selected charge review detail with candidate, documentation, coding, medical-necessity, risk-evidence, and denial-learning evidence rows plus local review buttons.
- `ChargeIntegrityLaneDistribution`: green/yellow/red/black readiness distribution and Charge Integrity lane counts.
- `ClaimGuardPrebillPanel`: prebill review panel without claim scoring, hold creation, claim release, claim submission, or charge finalization.
- `ChargeCandidateBoundaryPanel`: candidate review panel without charge creation, approval, coding finalization, writeback, or claim submission.
- `DocumentationGapBoundaryPanel`: documentation support panel without sufficiency decision, provider query, documentation hold, medical-necessity finalization, or billing action.
- `RiskEvidenceBoundaryPanel`: source-freshness panel without diagnosis conclusion, risk adjustment, payer export, or claim behavior.
- `DenialLearningBoundaryPanel`: denial-learning panel without root-cause logging, rule mutation, training assignment, appeal submission, or automation.

Designers should keep the Charge Integrity screen operational and review-oriented, but not imply live claim-readiness scoring, charge creation, coding completion, medical-necessity determination, risk adjustment, denial automation, claim submission, payer submission, collections pressure, care denial, audit persistence, or persisted billing workflow state.

## M33 Value Studio Product Components

The M33 product pass adds value-based contract specific component needs to the existing AURA product UI system:

- `M33ValueStudioProductClient`: renderer for M33-S01 through M33-S05 with Value Studio cards, filters, readiness distribution, selected review detail, synthetic full-module stage flow, readiness dissection, route-specific workbench panels, disabled Value Studio action rail, local action log, and secondary source trace.
- `ValueStudioReviewCard`: synthetic patient/value review card showing time, review type, readiness, lane, owner, contract label, Stars/HEDIS label, risk boundary, attribution boundary, incentive boundary, payer submission boundary, and audit reference labels.
- `ValueStudioEvidenceDrawer`: selected value review detail with contract, Stars/HEDIS, risk, attribution, incentive, and payer-reporting evidence rows plus local review buttons.
- `ValueStudioLaneDistribution`: green/yellow/red/black readiness distribution and Value Studio lane counts.
- `ValueContractCockpitPanel`: contract review panel without contract import, performance calculation, payer update, export, or persistence.
- `StarsHedisBoundaryPanel`: measure review panel without measure evaluation, gap closure, score calculation, publication, or payer reporting.
- `RiskAdjustmentBoundaryPanel`: risk review panel without diagnosis conclusion, risk adjustment finalization, coding finalization, payer export, or claim behavior.
- `AttributionBoundaryPanel`: attribution review panel without roster import, payer call, attribution update, contract mutation, or persistence.
- `IncentiveModelBoundaryPanel`: opportunity review panel without incentive modeling, financial decision, publication, payer export, or payer submission.

Designers should keep the Value Studio screen operational and review-oriented, but not imply live contract import, performance calculation, quality measure publication, gap closure, risk adjustment, attribution update, incentive modeling, payer reporting, payer submission, audit persistence, or persisted value-based workflow state.

## M19 Command Center Product Components

The M19 product pass adds clinic-flow and operations-command specific component needs to the existing AURA product UI system:

- `M19CommandCenterProductClient`: renderer for M19-S01 through M19-S05 with Command Center cards, filters, readiness distribution, selected clinic-flow detail, synthetic full-module stage flow, readiness dissection, route-specific workbench panels, disabled Command Center action rail, local action log, and secondary source trace.
- `CommandCenterFlowCard`: synthetic patient/flow card showing time, review type, readiness, lane, owner, NP pod, MA pod, schedule pressure, room state, staff load, bottleneck source, intervention boundary, and audit reference labels.
- `CommandCenterEvidenceDrawer`: selected clinic-flow detail with schedule, room, staff, bottleneck, intervention, and autopilot evidence rows plus local review buttons.
- `CommandCenterLaneDistribution`: green/yellow/red/black readiness distribution and Command Center lane counts.
- `FlowCommandPanel`: flow rollup panel without wait-time prediction, room assignment, intervention approval, patient messaging, or workflow routing.
- `SequenceOptimizerBoundaryPanel`: sequence review panel without optimizer execution, sequence mutation, rescheduling, telehealth conversion, or workflow routing.
- `StaffLoadBoundaryPanel`: role pressure panel without staff redeployment, productivity scoring, assignment update, staff-location tracking, or persistence.
- `BottleneckRootCauseBoundaryPanel`: bottleneck review panel without root-cause calculation, event emission, incident creation, defect creation, or recovery workflow routing.
- `AutopilotGovernanceBoundaryPanel`: autopilot queue panel without Level 5 autopilot, recommendation approval, rollback activation, telemetry, or workflow execution.

Designers should keep the Command Center screen operational and review-oriented, but not imply live RTLS, delay prediction, wait-time calculation, optimization, intervention approval, room assignment, staff rebalance, patient messaging, autopilot execution, audit persistence, event emission, workflow routing, or persisted flow state.

## M14 InfectionShield Product Components

The M14 product pass adds infection-control readiness specific component needs to the existing AURA product UI system:

- `M14InfectionShieldProductClient`: renderer for M14-S01 through M14-S05 with InfectionShield cards, filters, readiness distribution, selected safety detail, synthetic full-module stage flow, readiness dissection, route-specific workbench panels, disabled InfectionShield action rail, local action log, and secondary source trace.
- `InfectionShieldSafetyCard`: synthetic patient/safety card showing time, visit type, readiness, lane, owner, room status, PPE status, cleaning status, exposure review, equipment state, infection/rooming caveat, and audit reference labels.
- `InfectionShieldEvidenceDrawer`: selected safety detail with room, PPE, cleaning, exposure, equipment, and source evidence rows plus local review buttons.
- `InfectionShieldLaneDistribution`: green/yellow/red/black readiness distribution and safety lane counts.
- `RoomSafetyBoundaryPanel`: room review panel without room assignment, direct-rooming decision, clean verification, patient instruction, or room release.
- `PpeReadinessBoundaryPanel`: PPE review panel without PPE confirmation, inventory mutation, staff instruction, or task routing.
- `CleaningBoundaryPanel`: contact-time and room-state panel without cleaning task creation, completion, clean-state verification, timer behavior, audit write, or room release.
- `ExposureReviewBoundaryPanel`: exposure source panel without reconstruction, window calculation, investigation start, staff-location analytics, export, or publication.
- `EquipmentCleanStateBoundaryPanel`: equipment review panel without cleaning records, equipment release, room block/release, EVS routing, or persistence.

Designers should keep the InfectionShield screen operational and safety-oriented, but not imply live infection-risk screening, RTLS ingestion, direct-rooming decisions, room release, clean verification, PPE confirmation, exposure reconstruction, patient instructions, infection-control overrides, audit persistence, event emission, workflow routing, or persisted infection-control state.

## M02 Flow RTLS Product Components

The M02 product pass adds clinic digital twin and location-confidence specific component needs to the existing AURA product UI system:

- `M02FlowRtlsProductClient`: renderer for M02-S01 through M02-S05 with Flow RTLS cards, filters, readiness distribution, selected flow detail, synthetic full-module stage flow, readiness dissection, route-specific workbench panels, disabled Flow RTLS action rail, local action log, and secondary source trace.
- `FlowRtlsReviewCard`: synthetic patient/flow card showing time, visit type, readiness, lane, owner, zone label, map source, anchor health, confidence, asset proximity, room state, and audit reference labels.
- `FlowRtlsEvidenceDrawer`: selected flow detail with map, anchor, confidence, asset, room, and simulation evidence rows plus local review buttons.
- `FlowRtlsLaneDistribution`: green/yellow/red/black readiness distribution and flow lane counts.
- `ClinicMapBoundaryPanel`: map review panel without live RTLS ingestion, live map values, patient tracking, staff tracking, or room assignment.
- `AnchorHealthBoundaryPanel`: anchor review panel without device reads, vendor adapter calls, Azure IoT Hub calls, or edge gateway reads.
- `LocationConfidenceBoundaryPanel`: confidence timeline panel without ping normalization, semantic-location computation, dwell calculation, or event publication.
- `AssetProximityBoundaryPanel`: asset review panel without live equipment search, asset tracking, staff lookup, staff productivity scoring, room assignment, or routing.
- `RtlsSimulationBoundaryPanel`: simulation console without generated pings, event replay, clinic-day replay, live device reads, or event publication.

Designers should keep the Flow RTLS screen operational and spatially useful, but not imply live location tracking, staff lookup, productivity scoring, patient movement history, RTLS ingestion, room assignment, optimizer behavior, event replay, audit persistence, workflow routing, or persisted location state.
## M20 AssetOps Product Components

The M20 product module reuses the AURA product shell, route navigation, compact workflow rail, readiness badges, status chips, selected-detail drawer, disabled action rail, readiness dissection, state-coverage cards, local action log, and developer trace drawer.

Components now represented in code:
- AssetOps product route shell for all five M20 routes.
- Synthetic AssetOps review card for room/equipment/supply/cleaning/maintenance/inventory context.
- AssetOps filter bar for lane, owner, and sort controls.
- Selected AssetOps detail drawer with local reviewed-state controls.
- Route-specific AssetOps workbench panel for command board, supply panel, EVS queue, equipment cleaning, and inventory timeline.
- AssetOps state-coverage grid for loading, empty, ready, degraded, permission-denied, and error states.

Components that may need stronger design-system treatment in Figma:
- asset/equipment/supply readiness card variants;
- EVS turnover queue row;
- supply par-level risk tile;
- room capability and maintenance status chips;
- inventory event timeline item;
- disabled AssetOps action rail with clear safety language.

## M35 Resilience Product Components

The M35 product module reuses the AURA product shell, route navigation, compact workflow rail, readiness badges, status chips, selected-detail drawer, disabled action rail, readiness dissection, state-coverage cards, local action log, and developer trace drawer.

Components now represented in code:
- Security Operations product route shell for all five M35 routes.
- Synthetic Security Operations review card for system health, incident, downtime, backup, restore, vulnerability, secret, and audit context.
- Resilience filter bar for lane, owner, and sort controls.
- Selected Security Operations detail drawer with local reviewed-state controls.
- Route-specific resilience workbench panel for SOC, incident response, downtime command, runbook viewer, and recovery drill simulator.
- Security Operations state-coverage grid for loading, empty, ready, degraded, permission-denied, and error states.

Components that may need stronger design-system treatment in Figma:
- incident severity and owner review card variants;
- downtime manual-mode checklist tile;
- backup/restore evidence tile;
- vulnerability-aging review row;
- secret-rotation boundary chip;
- audit-evidence timeline item;
- disabled Security Operations action rail with clear no-runtime language.

## M18 Patient Concierge Product Components

The M18 product module reuses the AURA product shell, route navigation, compact workflow rail, readiness badges, status chips, selected-detail drawer, disabled action rail, readiness dissection, state-coverage cards, local action log, and developer trace drawer.

Components now represented in code:
- Patient Concierge product route shell for all five M18 routes.
- Synthetic Patient Concierge review card for inbox, campaign, digital form, wait-board, preference, access-barrier, and financial-message context.
- Patient Concierge filter bar for lane, owner, and sort controls.
- Selected Patient Concierge detail drawer with local reviewed-state controls.
- Route-specific Patient Concierge workbench panel for inbox, campaign builder, digital forms, wait board, and financial message console.
- Patient Concierge state-coverage grid for loading, empty, ready, degraded, permission-denied, and error states.

Components that may need stronger design-system treatment in Figma:
- engagement inbox card variants;
- campaign draft review tile;
- digital form readiness row;
- wayfinding/wait-board status strip;
- financial-message safety review card;
- digital access barrier chip;
- disabled Patient Concierge action rail with clear no-communication language.

## M27 Hybrid Care Product Components

The M27 product module reuses the AURA product shell, route navigation, compact workflow rail, readiness badges, status chips, selected-detail drawer, disabled action rail, readiness dissection, state-coverage cards, local action log, and developer trace drawer.

Components now represented in code:
- VirtualCare product route shell for all five M27 routes.
- Synthetic VirtualCare review card for modality, telehealth, virtual rooming, RPM/RTM signal, remote escalation, device, and patient instruction context.
- Hybrid care filter bar for lane, owner, and sort controls.
- Selected VirtualCare detail drawer with local reviewed-state controls.
- Route-specific VirtualCare workbench panel for hybrid care board, telehealth queue, RPM/RTM signal monitor, remote escalation panel, and device onboarding workflow.
- VirtualCare state-coverage grid for loading, empty, ready, degraded, permission-denied, and error states.

Components that may need stronger design-system treatment in Figma:
- hybrid modality readiness card variants;
- telehealth precheck row;
- virtual rooming checklist preview;
- RPM/RTM source-freshness tile;
- remote escalation safety card;
- device onboarding evidence row;
- disabled VirtualCare action rail with clear no-remote-runtime language.

## M09 Records Component Needs Addendum

M09 reuses the product shell, developer trace drawer, readiness badges, status chips, route navigation, workflow rail, card grid, selected-item drawer, readiness breakdown, state coverage panel, disabled action rail, and action log patterns. M09-specific components are currently implemented inside `apps/web/app/m09-records-product-client.js`; future extraction candidates are RecordsCard, RecordsDrawer, RecordsBreakdown, RecordsRouteSpecificPanel, and RecordsStateCoverage.

## M10 Medication Sentinel Component Needs Addendum

M10 reuses the product shell, developer trace drawer, readiness badges, status chips, route navigation, workflow rail, card grid, selected-item drawer, readiness breakdown, state coverage panel, disabled action rail, and action log patterns. M10-specific components are currently implemented inside `apps/web/app/m10-medication-sentinel-product-client.js`; future extraction candidates are MedicationCard, MedicationDrawer, MedicationBreakdown, MedicationRouteSpecificPanel, and MedicationStateCoverage.

## M05 Panel Component Needs Addendum

M05 reuses the product shell, developer trace drawer, readiness badges, status chips, route navigation, workflow rail, card grid, selected-item drawer, readiness breakdown, state coverage panel, disabled action rail, and action log patterns. M05-specific components are currently implemented inside `apps/web/app/m05-panel-product-client.js`; future extraction candidates are PanelCard, PanelDrawer, PanelBreakdown, PanelRouteSpecificPanel, and PanelStateCoverage.

Figma should consider stronger component variants for panel-risk review cards, outreach campaign draft rows, recall gap ownership cards, no-show context chips, value-based opportunity tiles, consent boundary chips, and disabled action rails that clearly separate local synthetic review from real outreach, scheduling, messaging, payer, and writeback behavior.

## M06 Access Component Needs Addendum

M06 reuses the product shell, developer trace drawer, readiness badges, status chips, route navigation, workflow rail, card grid, selected-item drawer, readiness breakdown, state coverage panel, disabled action rail, and action log patterns. M06-specific components are currently implemented inside `apps/web/app/m06-access-product-client.js`; future extraction candidates are AccessCard, AccessDrawer, AccessBreakdown, AccessRouteSpecificPanel, and AccessStateCoverage.

Figma should consider stronger component variants for smart schedule cards, capacity pressure tiles, visit-type decision rows, slot-template review cards, provider/MA continuity chips, schedule-risk boundary badges, and disabled action rails that clearly separate local synthetic review from real classification, simulation, booking, messaging, scheduling-system, and writeback behavior.
## M22 AURA Intelligence Product UI Addendum

Existing reusable pieces used by M22:
- `AuraProductShell`
- `DevTraceDrawer`
- `ReadinessBadge`
- `StatusChip`
- `SyntheticClinicWorkflowRail`

M22-specific component candidates to extract if this pattern repeats:
- `IntelligenceCard` for synthetic cohort cards with metric, quality, revenue, outcomes, equity, and runtime labels.
- `IntelligenceDrawer` for selected-cohort evidence review and local owner/lane controls.
- `IntelligenceBreakdown` for metric snapshot, quality, revenue, outcomes, equity, forecast, and drilldown labels.
- `IntelligenceRouteSpecificPanel` for executive dashboard, quality/revenue/outcomes, equity, forecasting, and drilldown screen intent.
- `IntelligenceStateCoverage` for loading, empty, ready, degraded, permission-denied, and error states.

Do not create components that imply live metric computation, dashboard export, forecast execution, insight generation, model execution, warehouse refresh, or persisted metric snapshots.
## M23 AURA Copilot Product UI Addendum

Existing reusable pieces used by M23:
- `AuraProductShell`
- `DevTraceDrawer`
- `ReadinessBadge`
- `StatusChip`

M23-specific component candidates to extract if this pattern repeats:
- `CopilotReviewCard` for synthetic draft, prompt, source, model, tool, review, and safety labels.
- `CopilotReviewDrawer` for selected-case evidence review and local owner/lane controls.
- `CopilotReadinessBreakdown` for prompt, source, model, tool, human-review, safety, and draft-placeholder labels.
- `CopilotRouteSpecificPanel` for Copilot panel, agent run inspector, prompt registry, tool approval, and RAG source viewer screen intent.
- `CopilotStateCoverage` for loading, empty, ready, degraded/model-unavailable/source-missing, permission-denied, and error states.

Do not create components that imply model calls, generated output, RAG retrieval, tool execution, prompt publication, output approval/rejection execution, audit persistence, workflow routing, source text display, or writeback.
## M24 AURA Govern Product UI Addendum

Existing reusable pieces used by M24:
- `AuraProductShell`
- `DevTraceDrawer`
- `ReadinessBadge`
- `StatusChip`

M24-specific component candidates to extract if this pattern repeats:
- `GovernReviewCard` for synthetic model-card, risk, bias/drift, evidence, regulatory-boundary, incident, and human-review labels.
- `GovernReviewDrawer` for selected-model evidence review and local owner/lane controls.
- `GovernReadinessBreakdown` for model-card, risk assessment, bias/drift, evidence-pack, regulatory-boundary, incident, and human-review labels.
- `GovernRouteSpecificPanel` for AI governance console, model registry, bias/drift monitor, human override audit, and regulatory boundary board screen intent.
- `GovernStateCoverage` for loading, empty, ready, degraded/source-stale/evidence-missing, permission-denied, and error states.

Do not create components that imply governance execution, model registry mutation, bias/drift evaluation, evidence-pack generation, AI incident logging, regulatory conclusions, audit persistence, workflow routing, external compliance-system calls, or writeback.

## M00 AURA Admin Studio Product UI Addendum

Existing reusable pieces used by M00:
- `AuraProductShell`
- `DevTraceDrawer`
- `ReadinessBadge`
- `StatusChip`

M00-specific component candidates to extract if this pattern repeats:
- `AdminStudioReviewCard` for synthetic tenant, site, service-line, care-pod, feature-flag, configuration, policy, role-bundle, and environment labels.
- `AdminStudioReviewDrawer` for selected-artifact evidence review and local owner/lane controls.
- `AdminStudioReadinessBreakdown` for tenant setup, site, service-line, care-pod, feature-flag, configuration, policy-version, role-bundle, and environment-readiness labels.
- `AdminStudioRouteSpecificPanel` for tenant setup wizard, feature flag matrix, rule-pack publish flow, configuration diff viewer, and environment readiness board screen intent.
- `AdminStudioStateCoverage` for loading, empty, ready, configuration-drift, policy-approval-required, environment-not-ready, permission-denied, and error states.

Do not create components that imply tenant creation, site creation, service-line creation, care-pod creation, feature-flag mutation, configuration-profile publishing, policy approval, role-bundle mutation, environment readiness mutation, identity-provider calls, cloud-service calls, audit persistence, workflow routing, RBAC/ABAC enforcement, or writeback.

## M01 AURA Trust Product UI Addendum

Existing reusable pieces used by M01:
- `AuraProductShell`
- `DevTraceDrawer`
- `ReadinessBadge`
- `StatusChip`

M01-specific component candidates to extract if this pattern repeats:
- `TrustReviewCard` for synthetic role, permission, Entra mapping, attribute-policy, access-review, consent, caregiver-access, break-glass, and audit labels.
- `TrustReviewDrawer` for selected-context evidence review and local owner/lane controls.
- `TrustReadinessBreakdown` for role, permission, Entra mapping, attribute policy, access review, consent, caregiver access, break-glass, and audit-metadata labels.
- `TrustRouteSpecificPanel` for role builder, Entra group mapping, access review queue, break-glass console, and consent/ROI viewer screen intent.
- `TrustStateCoverage` for loading, empty, ready, consent-redacted, break-glass-disabled, permission-denied, and error states.

Do not create components that imply authentication, authorization, RBAC evaluation, ABAC evaluation, consent evaluation, caregiver-access grants, break-glass opening or closing, Entra calls, identity-provider calls, audit persistence, event emission, workflow routing, database access, or writeback.

## M25 AURA Integrate Product UI Addendum

Existing reusable pieces used by M25:
- `AuraProductShell`
- `DevTraceDrawer`
- `ReadinessBadge`
- `StatusChip`

M25-specific component candidates to extract if this pattern repeats:
- `IntegrateReviewCard` for synthetic connection, adapter, mapping, FHIR, HL7, X12, RTLS, webhook, sync-job, dead-letter, and error labels.
- `IntegrateReviewDrawer` for selected-package evidence review and local owner/lane controls.
- `IntegrateReadinessBreakdown` for connection, adapter, mapping-profile, FHIR, HL7, X12, RTLS, webhook, sync-job, dead-letter, and integration-error labels.
- `IntegrateRouteSpecificPanel` for integration hub, FHIR mapping, HL7 feed, X12 transaction, and RTLS adapter screen intent.
- `IntegrateStateCoverage` for loading, empty, ready, mapping-stale, adapter-offline, future-runtime-blocked, permission-denied, and error states.

Do not create components that imply FHIR API calls, HL7 message consumption, X12 transaction processing, RTLS adapter calls, credential use, dead-letter replay, EHR writeback, integration middleware, webhook mutation, sync-job execution, audit persistence, event emission, workflow routing, database access, payer calls, or external integration behavior.

## M26 AURA Data Product UI Addendum

Existing reusable pieces used by M26:
- `AuraProductShell`
- `DevTraceDrawer`
- `ReadinessBadge`
- `StatusChip`

M26-specific component candidates to extract if this pattern repeats:
- `DataReviewCard` for synthetic canonical entity, graph, event-envelope, lineage, retention, search, vector, warehouse, and data-quality labels.
- `DataReviewDrawer` for selected-package evidence review and local owner/lane controls.
- `DataReadinessBreakdown` for canonical entity, graph node, graph edge, event envelope, lineage, retention, search index, vector metadata, warehouse, and data-quality labels.
- `DataRouteSpecificPanel` for Data Cloud console, knowledge graph, search/vector, retention, and data-quality screen intent.
- `DataStateCoverage` for loading, empty, ready, lineage-stale, index-blocked, retention-blocked, permission-denied, and error states.

Do not create components that imply database access, warehouse loading or queries, vector-store queries, search-index updates, graph mutation, lineage mutation, retention execution, data-quality job execution, payload display, audit persistence, event emission, workflow routing, external integration behavior, or writeback.

## M28 AURA Rules Studio Product UI Addendum

Existing reusable pieces used by M28:
- `AuraProductShell`
- `DevTraceDrawer`
- `ReadinessBadge`
- `StatusChip`

M28-specific component candidates to extract if this pattern repeats:
- `RulesStudioReviewCard` for synthetic rule-set, condition, action, standing-order, payer-rule, stop-logic, simulation, approval, rollback, and decision-trace labels.
- `RulesStudioReviewDrawer` for selected-package evidence review and local owner/lane controls.
- `RulesStudioReadinessBreakdown` for rule-set, condition, action, standing-order, payer-rule, stop-logic, simulation, approval, rollback, and decision-trace labels.
- `RulesStudioRouteSpecificPanel` for rules studio, standing order, payer rule, stop logic, and simulation screen intent.
- `RulesStudioStateCoverage` for loading, empty, ready, approval-blocked, simulation-blocked, policy-enforcement-blocked, permission-denied, and error states.

Do not create components that imply rule authoring execution, simulation execution, approval execution, rule activation, rule rollback, policy enforcement, standing-order activation, payer-rule evaluation, medical-necessity decisions, clinical orders, audit persistence, event emission, workflow routing, external integration behavior, or writeback.

## M29 AURA Excellence Product UI Addendum

Existing reusable pieces used by M29:
- `AuraProductShell`
- `DevTraceDrawer`
- `ReadinessBadge`
- `StatusChip`

M29-specific component candidates to extract if this pattern repeats:
- `ExcellenceReviewCard` for synthetic defect, root-cause, corrective-action, training, playbook, reliability-metric, review-meeting, experiment, verification, and no-blame labels.
- `ExcellenceReviewDrawer` for selected-package evidence review and local owner/lane controls.
- `ExcellenceReadinessBreakdown` for defect, root-cause, corrective-action, training, playbook, reliability metric, review meeting, experiment, verification, and no-blame review labels.
- `ExcellenceRouteSpecificPanel` for Excellence Loop board, defect log, training assignment tracker, root cause analysis canvas, and improvement experiment tracker screen intent.
- `ExcellenceStateCoverage` for loading, empty, ready, defect-blocked, training-blocked, workflow-blocked, permission-denied, and error states.

Do not create components that imply defect creation, root-cause assignment, improvement action creation, training assignment, playbook publishing, excellence workflow routing, audit persistence, event emission, workflow routing, external integration behavior, HR action, punitive workflow, or writeback.

## M30 AURA Primary Care Service Playbook Product UI Addendum

Existing reusable pieces used by M30:
- `AuraProductShell`
- `DevTraceDrawer`
- `ReadinessBadge`
- `StatusChip`

M30-specific component candidates to extract if this pattern repeats:
- `PlaybookReviewCard` for synthetic service-line, visit-type, checklist, service-state, opportunity, guardrail, billing-readiness, clinical-readiness, payer-rule, version, and human-review labels.
- `PlaybookReviewDrawer` for selected-package evidence review and local owner/lane controls.
- `PlaybookReadinessBreakdown` for service-line, visit-type, checklist, service-state, opportunity, guardrail, billing readiness, clinical readiness, payer rule, version, and human-review labels.
- `PlaybookRouteSpecificPanel` for Primary Care Service Playbook home, AWV/IPPE builder, TCM command view, chronic follow-up, and procedure/vaccine/lab guardrail screen intent.
- `PlaybookStateCoverage` for loading, empty, ready, checklist-blocked, billing-blocked, guardrail-blocked, permission-denied, and error states.

Do not create components that imply playbook execution, service readiness marking, service-state transition, checklist completion, billing-readiness calculation, service opportunity creation, payer evaluation, clinical readiness finalization, audit persistence, event emission, workflow routing, external integration behavior, orders, coding, claims, or writeback.

## M31 AURA Specialty Pack Product UI Addendum

Existing reusable pieces used by M31:
- `AuraProductShell`
- `DevTraceDrawer`
- `ReadinessBadge`
- `StatusChip`

M31-specific component candidates to extract if this pattern repeats:
- `SpecialtyPackReviewCard` for synthetic specialty pack, workflow, UI pack, metric, RCM mapping, rule bundle, fixture, configuration, deployment, version, and SME review labels.
- `SpecialtyPackReviewDrawer` for selected-package evidence review and local owner/lane controls.
- `SpecialtyPackReadinessBreakdown` for specialty pack, workflow, UI pack, metric, RCM mapping, rule bundle, fixture, configuration, deployment, version, and SME review labels.
- `SpecialtyPackRouteSpecificPanel` for Specialty Pack catalog, workflow composer, UI pack previewer, metric and RCM mapper, and deployment simulator screen intent.
- `SpecialtyPackStateCoverage` for loading, empty, ready, workflow-blocked, fixture-blocked, deployment-blocked, permission-denied, and error states.

Do not create components that imply specialty pack install, specialty pack enablement, specialty workflow creation, fixture execution, rule-bundle activation, deployment, specialty automation, audit persistence, event emission, workflow routing, external integration behavior, orders, billing actions, claims, or writeback.

## M32 AURA Supervision Product UI Addendum

Existing reusable pieces used by M32:
- `AuraProductShell`
- `DevTraceDrawer`
- `ReadinessBadge`
- `StatusChip`

M32-specific component candidates to extract if this pattern repeats:
- `SupervisionReviewCard` for synthetic supervision relationship, NP, collaborator, chart-review, credentialing, payer-enrollment, scope-policy, collaboration-agreement, and oversight labels.
- `SupervisionReviewDrawer` for selected-packet evidence review and local owner/lane controls.
- `SupervisionReadinessBreakdown` for NP supervision, collaborator, chart review, credentialing, payer enrollment, scope policy, collaboration agreement, and medical-director oversight labels.
- `SupervisionRouteSpecificPanel` for supervision assignment, chart review queue, medical director oversight, credentialing/payer enrollment, and scope policy screen intent.
- `SupervisionStateCoverage` for loading, empty, ready, chart-review-blocked, credentialing-blocked, scope-policy-blocked, permission-denied, and error states.

Do not create components that imply supervision assignment, chart-review routing, chart-review completion, medical-director signoff, credentialing mutation, payer-enrollment mutation, scope-policy enforcement, legal conclusions, audit persistence, event emission, workflow routing, external integration behavior, clinical actions, billing actions, claims, or writeback.

## M34 AURA Developer Platform Product UI Addendum

Existing reusable pieces used by M34:
- `AuraProductShell`
- `DevTraceDrawer`
- `ReadinessBadge`
- `StatusChip`

M34-specific component candidates to extract if this pattern repeats:
- `DeveloperPlatformReviewCard` for synthetic sandbox, fixture, schema registry, contract artifact, SDK build, event replay, API key environment, and Codex harness labels.
- `DeveloperPlatformReviewDrawer` for selected-packet evidence review and local owner/lane controls.
- `DeveloperPlatformReadinessBreakdown` for sandbox, fixture, schema registry, contract artifact, SDK build, event replay, API key environment, and Codex harness labels.
- `DeveloperPlatformRouteSpecificPanel` for developer portal, SDK explorer, API key/environment console, sandbox seeder, and Codex build harness screen intent.
- `DeveloperPlatformStateCoverage` for loading, empty, ready, secret-redacted, sandbox-disabled, contract-drift, permission-denied, and error states.

Do not create components that imply API-key creation, secret display/storage, sandbox creation, fixture-patient generation, sandbox data seeding, SDK generation/builds, schema registration, contract publication, event replay, event migration, Codex task execution, Codex run persistence, audit persistence, event emission, workflow routing, external integration behavior, clinical actions, billing actions, claims, or writeback.
