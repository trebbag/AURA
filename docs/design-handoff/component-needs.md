<!-- Generated design handoff from current static shell catalogs and source-trace metadata. Do not treat these docs as runtime behavior authority. -->
# AURA ClinicOS Design Handoff Component Needs

Generated: 2026-05-21

## Current Component Reality

The current web app exposes static shell metadata and route wrappers. Component names in the shell catalogs describe the intended reusable UI vocabulary, but many are design targets or shell-level placeholders rather than fully interactive production components. Designers should preserve the existing source-trace vocabulary and disabled-behavior boundaries instead of inventing new workflow actions.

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

- A universal `StaticBoundaryBanner` for all disabled shell pages.
- A `SourceTracePanel` that consistently lists module ID, screen ID, route, operation refs, event refs, RBAC labels, and test refs.
- A `DisabledActionButton` pattern with tooltip/help text explaining future human-review requirements.
- A `SyntheticDataBadge` and `NoPhiFixtureNotice` for all mock data.
- A `SafeUnknownRouteState` for missing route/screen IDs.
- A `RoleRequirementSummary` that displays role labels without enforcing permissions.
- A `HealthcareSafetyReviewBanner` for clinical, billing, infection-control, payer, AI, and writeback-sensitive surfaces.
- A `ResponsiveOperationalBoard` pattern for command center, work queue, scheduling, rooming, and capacity pages.
- A `ReviewEvidencePackPanel` for governance, CI, static QA, contract, and runtime-readiness screens.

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
