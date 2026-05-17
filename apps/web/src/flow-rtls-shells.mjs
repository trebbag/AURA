import {
  backlogItems,
  contracts,
  databaseObjects,
  events,
  getModule,
  getTestsForModule,
  operations,
  rbacGrants,
  routes,
  screens
} from '../../../packages/contracts/src/index.mjs';
import {
  getScenariosForModule,
  syntheticFixtureSafety
} from '../../../packages/test-fixtures/src/index.mjs';

export const flowRtlsShellSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  runtimeAppImplemented: true,
  runtimeShellImplemented: true,
  containsPhi: false,
  performsAuthorization: false,
  enforcesRbac: false,
  performsValidation: false,
  callsApi: false,
  performsWorkflowRouting: false,
  performsDatabaseAccess: false,
  performsWriteback: false,
  emitsEvents: false,
  sendsPatientCommunications: false,
  mockAdapterBoundaryImplemented: true,
  performsRtlsIngestion: false,
  callsVendorRtlsAdapter: false,
  callsAzureIotHub: false,
  readsEdgeGateway: false,
  buffersEdgeEvents: false,
  replaysEvents: false,
  normalizesLocationPings: false,
  computesSemanticLocation: false,
  computesRoomState: false,
  computesAssetState: false,
  computesDwellIntervals: false,
  computesFlowSignals: false,
  publishesLocationEvents: false,
  simulatesLocationEvents: false,
  performsLiveRtlsReads: false,
  performsPatientTracking: false,
  performsIndividualStaffLookup: false,
  performsStaffProductivityScoring: false,
  exposesUnnecessaryPhi: false,
  assignsRooms: false,
  performsOptimizerRoomAssignment: false,
  overridesInfectionShield: false,
  determinesClinicalAppropriateness: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false
});

export const flowRtlsMockAdapterContract = Object.freeze({
  moduleId: 'M02',
  sourceStatus: 'source-specified-static-mock-adapter-boundary',
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  adapterEnabled: false,
  emitsEvents: false,
  generatesPings: false,
  replaysClinicDays: false,
  storesMovementData: false,
  readsLiveDevices: false,
  vendorNeutral: true,
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M02',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M02',
    'docs/generated/build-ledger.md'
  ])
});

export const flowRtlsStateKeys = Object.freeze([
  'loading',
  'empty',
  'ready',
  'needs-review',
  'human-review-required',
  'integration-stale',
  'offline-degraded',
  'permission-denied',
  'error'
]);

export const flowRtlsScreenIds = Object.freeze(['M02-S01', 'M02-S02', 'M02-S03', 'M02-S04', 'M02-S05']);

const componentNamesByArchetype = Object.freeze({
  'work-queue': Object.freeze([
    'AppShell',
    'ContextHeader',
    'FilterBar',
    'SavedViewSelector',
    'WorkQueueBoard',
    'DetailDrawer',
    'ActionPanel',
    'AuditTrail',
    'CopilotSidecar',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
  ]),
  authoring: Object.freeze([
    'AppShell',
    'ContextHeader',
    'FilterBar',
    'SavedViewSelector',
    'WorkQueueBoard',
    'DetailDrawer',
    'ActionPanel',
    'AuditTrail',
    'CopilotSidecar',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary',
    'Stepper',
    'ValidationPanel',
    'DiffViewer',
    'SimulationPreview',
    'PublishApprovalPanel'
  ]),
  'focused-panel': Object.freeze([
    'AppShell',
    'ContextHeader',
    'FilterBar',
    'SavedViewSelector',
    'DetailDrawer',
    'ActionPanel',
    'AuditTrail',
    'CopilotSidecar',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
  ]),
  'operational-screen': Object.freeze([
    'AppShell',
    'ContextHeader',
    'Timeline',
    'WorkQueueBoard',
    'DetailDrawer',
    'ActionPanel',
    'AuditTrail',
    'CopilotSidecar',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
  ]),
  'command-center': Object.freeze([
    'AppShell',
    'ContextHeader',
    'MetricTile',
    'FilterBar',
    'SavedViewSelector',
    'WorkQueueBoard',
    'DetailDrawer',
    'ActionPanel',
    'AuditTrail',
    'CopilotSidecar',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
  ]),
  'analysis-viewer': Object.freeze([
    'AppShell',
    'ContextHeader',
    'FilterBar',
    'SavedViewSelector',
    'WorkQueueBoard',
    'DetailDrawer',
    'ActionPanel',
    'AuditTrail',
    'CopilotSidecar',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary',
    'Timeline/Graph/Map/TrendCanvas'
  ])
});

const layoutZonesByArchetype = Object.freeze({
  'work-queue': Object.freeze([
    'Filter bar with role, owner, status, priority, service line, visit type, payer, site, date, and readiness state.',
    'Queue board or data grid with saved views and SLA heat indicators.',
    'Task/detail drawer with evidence, source links, comments, attachments, and action history.',
    'Bulk action toolbar that appears only when selected items share the same permitted action.',
    'Escalation and handoff panel for assigning named owners and due times.'
  ]),
  authoring: Object.freeze([
    'Left stepper or section rail listing configuration sections, validation state, draft/published status, and dependencies.',
    'Central authoring canvas with form controls, rule blocks, field mappings, templates, or content fragments.',
    'Right validation panel with errors, warnings, simulation results, and impact preview.',
    'Version history and diff viewer available before publish.',
    'Publish/submit action panel with approval requirements and rollback notes.'
  ]),
  'focused-panel': Object.freeze([
    'Compact header showing patient/visit/task context and current state.',
    'Primary panel content with the focused workflow or decision context.',
    'Inline evidence chips, validation messages, and stop/warning banners.',
    'Action footer with save, assign, approve, reject, defer, cancel, or send controls.',
    'Audit mini-timeline showing actor, timestamp, and writeback target.'
  ]),
  'operational-screen': Object.freeze([
    'Workflow context header with selected asset, room, zone, confidence level, source freshness, and blocker state.',
    'Proximity or timeline panel for source-specified asset, room, semantic-location, and dwell-state metadata.',
    'Task board or checklist for source evidence, role owner, confidence review, and required approvals.',
    'Detail drawer with source links, comments, audit history, permitted actions, and validation results.',
    'Approval and exception panel that keeps movement tracking, room assignment, event replay, patient communication, and writeback disabled.'
  ]),
  'command-center': Object.freeze([
    'Sticky context header with tenant, site, date/session, role, data freshness, and global critical alerts.',
    'Metric tile row summarizing volume, risk, SLA breach, unresolved blockers, and integration health.',
    'Main operational board with prioritized rows/cards and drill-down drawers.',
    'Right-side CopilotSidecar for explanation, draft huddle notes, or recommended next actions.',
    'Bottom audit/event stream showing last high-impact changes.'
  ]),
  'analysis-viewer': Object.freeze([
    'Context header with selected entity and confidence/data freshness indicators.',
    'Visualization canvas for graph, map, timeline, source viewer, or trend explorer.',
    'Layer/filter controls for source type, time window, confidence, module, and risk level.',
    'Evidence drawer with source provenance, related events, related tasks, and linked patients/visits when permitted.',
    'Export/share controls governed by PHI and role restrictions.'
  ])
});

const actionsByArchetype = Object.freeze({
  'work-queue': Object.freeze([
    'claim task',
    'assign task',
    'change priority',
    'add note',
    'request evidence',
    'complete task',
    'escalate overdue item',
    'open location confidence',
    'simulate location event',
    'flag stale RTLS signal'
  ]),
  authoring: Object.freeze([
    'create draft',
    'save draft',
    'validate configuration',
    'simulate impact',
    'request approval',
    'publish approved version',
    'view diff',
    'open location confidence',
    'simulate location event',
    'flag stale RTLS signal'
  ]),
  'focused-panel': Object.freeze([
    'review context',
    'edit permitted field',
    'approve',
    'reject',
    'defer',
    'send for review',
    'save audit note',
    'open location confidence',
    'simulate location event',
    'flag stale RTLS signal'
  ]),
  'operational-screen': Object.freeze([
    'open proximity context',
    'open location confidence',
    'request equipment search review',
    'flag stale RTLS signal',
    'request infection-control review',
    'save audit note'
  ]),
  'command-center': Object.freeze([
    'open priority item',
    'acknowledge alert',
    'drill into metric',
    'assign owner',
    'create huddle item',
    'export permitted summary',
    'open location confidence',
    'simulate location event',
    'flag stale RTLS signal'
  ]),
  'analysis-viewer': Object.freeze([
    'filter view',
    'open source evidence',
    'compare sources',
    'pin finding',
    'create task from finding',
    'export permitted evidence',
    'open location confidence',
    'simulate location event',
    'flag stale RTLS signal'
  ])
});

const flowRtlsStateBehavior = Object.freeze({
  loading: 'Render skeletons for header, filters, primary content, and detail drawer; do not show stale PHI without a stale-data banner.',
  empty: 'Explain why no items exist and offer the safest next action, such as clear filters, create draft, or open configuration.',
  ready: 'Show all permitted primary actions, filters, source links, and audit history with current data freshness.',
  'needs-review': 'Display review banner, required reviewer role, reason, due time, and blocked actions until review completes.',
  'human-review-required': 'Show the draft action, evidence, impact, writeback target, and approval panel; disable finalization until approval.',
  'integration-stale': 'Keep locally known state visible with a clear stale timestamp and prevent high-risk writeback until refreshed or exception-approved.',
  'offline-degraded': 'Allow read-only cached views and queue low-risk user notes locally if configured; block irreversible actions.',
  'permission-denied': 'Show a non-PHI denial message, missing permission category, and route to access request when policy allows.',
  error: 'Show recoverable error details, retry, contact support, and preserve unsaved user input where safe.'
});

const flowRtlsGuardrails = Object.freeze([
  'Do not allow mutation when required permission or ABAC context is missing.',
  'Require reason code for future save/send/approve actions affecting clinical, billing, infection-control, privacy, patient communication, EHR writeback, room optimization, staff location, event replay, or AI-generated content.',
  'Show freshness, source system, confidence, precision, and stale/conflict indicators for future vendor-neutral RTLS adapter, Azure IoT Hub, edge gateway, FHIR Location, HL7 ADT, EVS/cleaning, room-state, asset-state, semantic-location, and dwell-interval data.',
  'Keep RTLS ingestion, ping normalization, semantic-location computation, room-state computation, asset-state computation, dwell-interval computation, event publishing, event replay, live-device reads, room assignment, optimizer routing, patient tracking, staff lookup, staff analytics, and writeback controls disabled until required source evidence, permission, owner, purpose-of-use, confidence threshold, and review state are explicit.',
  'Do not ingest RTLS pings, normalize location streams, compute patient/staff/equipment/room state, infer patient-flow milestones, assign rooms, release rooms, search for staff, route patients, trigger cleaning workflows, create charge candidates, or publish events from this shell.',
  'Do not present precision beyond source confidence; future room, bay, chair, zone, or sub-room precision must be source-backed and visibly confidence-scored.',
  'Do not use RTLS alone to bill, discipline staff, make clinical decisions, make infection-control exceptions, determine direct-rooming, or make patient-flow decisions.',
  'Do not expose individual staff location, staff productivity scoring, patient movement history, or unnecessary PHI from this shell.',
  'Future mock-adapter behavior must remain synthetic-only, deterministic, source-linked, disabled by default, and unable to read live devices or emit operational events until explicit implementation rules and tests exist.',
  'AI-drafted outputs are source-linked draft support only and must not infer movement, identify staff, route patients, assign rooms, clear InfectionShield blockers, start patient communications, or finalize clinical, billing, privacy, or operations decisions.'
]);

const viewModelFields = Object.freeze([
  'screenContext',
  'filters',
  'summaryMetrics',
  'items',
  'selectedItem',
  'approvalContext',
  'copilotContext'
]);

const dataRequirements = Object.freeze([
  'Flow RTLS shell metadata is limited to RtlsTag, RtlsAnchor, LocationPing, SemanticLocation, RoomState, AssetState, DwellInterval, and FlowSignal source entities.',
  'Future Flow RTLS behavior must show source system, signal freshness, confidence, precision, stale state, duplicate suppression state, semantic-location basis, room-state basis, asset-state basis, dwell-threshold status, owner, purpose-of-use, and audit context only when source-backed.',
  'Future mock-adapter behavior must remain synthetic-only and must not generate location pings, replay clinic days, read live RTLS devices, store movement data, publish events, or write back to EHR/PM systems from this shell.',
  'Future staff-location views must show aggregate-only analytics by default, restrict individual lookup to explicit roles and purpose-of-use logging, and avoid punitive productivity scoring.',
  'This shell does not ingest RTLS pings, call RTLS vendors, call Azure IoT Hub, read edge gateways, buffer or replay events, normalize pings, compute semantic location, compute room or asset state, calculate dwell intervals, infer patient-flow milestones, assign rooms, override InfectionShield, publish events, expose unnecessary PHI, or write back to EHR/PM systems.'
]);

const flowRtlsScreens = screens
  .filter((screen) => flowRtlsScreenIds.includes(screen.screenId))
  .sort((left, right) => flowRtlsScreenIds.indexOf(left.screenId) - flowRtlsScreenIds.indexOf(right.screenId));

const m02RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M02').map((route) => [route.screenId, route]));
const m02Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M02'));
const m02Events = Object.freeze(events.filter((event) => event.moduleId === 'M02'));
const m02Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M02' || /^aura\.m02_/u.test(table.name))
);
const m02RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M02'));
const m02Tests = Object.freeze(getTestsForModule('M02'));
const m02BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M02'));
const m02SyntheticScenarios = Object.freeze(getScenariosForModule('M02').map((scenario) => scenario.scenarioId));

function shellStatesFor() {
  return Object.freeze(
    flowRtlsStateKeys.map((stateKey) =>
      Object.freeze({
        stateKey,
        requiredBySpec: true,
        shellOnly: true,
        productBehaviorImplemented: false
      })
    )
  );
}

function sourceTraceFor(screen, route) {
  return Object.freeze({
    moduleId: 'M02',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m02Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m02Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m02Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m02RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m02Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m02BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M02',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#M02',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m02RoutesByScreen.get(screen.screenId);
  const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);

  return Object.freeze({
    moduleId: 'M02',
    moduleName: getModule('M02')?.name,
    screenId: screen.screenId,
    screenName: screen.screenName,
    route: route?.route,
    archetype: screen.archetype,
    primaryUsers: Object.freeze([...(screen.primaryUsers ?? [])]),
    requiredLayoutZones: layoutZonesByArchetype[screen.archetype] ?? Object.freeze([]),
    componentNames: componentNamesByArchetype[screen.archetype] ?? Object.freeze(['AppShell', 'ContextHeader']),
    viewEntities: Object.freeze([...(screen.viewEntities ?? [])]),
    apiDependencies: Object.freeze([...(screen.apiDependencies ?? [])]),
    eventNames: Object.freeze([...(screen.eventNames ?? [])]),
    validationRules: Object.freeze([...(screen.validationRules ?? [])]),
    states: shellStatesFor(),
    detailBlueprint: Object.freeze({
      sourceStatus: 'source-specified-static-shell',
      productBehaviorImplemented: false,
      sourceArtifacts: sourceTraceFor(screen, route).sourceArtifacts,
      requiredLayoutZones: layoutZonesByArchetype[screen.archetype] ?? Object.freeze([]),
      viewModelFields,
      dataRequirements,
      stateBehavior: flowRtlsStateBehavior,
      guardrails: flowRtlsGuardrails,
      primaryActions,
      uiTestCases: Object.freeze([
        `Render ${route?.route} for an authorized static shell and verify all required layout zones and components appear.`,
        `Render ${route?.route} for an unauthorized static shell and verify permission-denied state contains no PHI.`,
        'Simulate stale vendor-neutral RTLS adapter, Azure IoT Hub, edge gateway, FHIR Location, HL7 ADT, EVS/cleaning, room-state, asset-state, or semantic-location state as static shell metadata and verify high-risk actions remain disabled.'
      ])
    }),
    acceptanceCriteria: Object.freeze([...(screen.acceptanceCriteria ?? [])]),
    actionSurface: Object.freeze({
      primaryActions,
      allActionsDisabled: true,
      noMutationHandlers: true,
      highRiskActionsRequireFutureHumanApproval: true,
      noRuntimeTelemetryEmission: true
    }),
    dataPolicy: Object.freeze({
      displaysSyntheticFixtureOnly: true,
      displaysPhi: false,
      liveIntegrationReads: false,
      liveIntegrationWrites: false,
      masksSensitiveListDataByDefault: true,
      staleIntegrationBannerRequired: true,
      sourceEvidenceRequiredBeforeFutureOperationalData: true
    }),
    accessibilityShell: Object.freeze({
      landmarksRequired: Object.freeze(['main', 'navigation']),
      keyboardNavigationRequired: true,
      screenReaderLabelsRequired: true,
      colorIndependentStatusRequired: true,
      reducedMotionRequired: true
    }),
    sourceTrace: sourceTraceFor(screen, route),
    syntheticScenarioIds: m02SyntheticScenarios,
    safety: flowRtlsShellSafety
  });
}

export const flowRtlsScreenShells = Object.freeze(flowRtlsScreens.map(toShell));
export const flowRtlsShellsByScreenId = Object.freeze(
  Object.fromEntries(flowRtlsScreenShells.map((shell) => [shell.screenId, shell]))
);
export const flowRtlsShellsByRoute = Object.freeze(
  Object.fromEntries(flowRtlsScreenShells.map((shell) => [shell.route, shell]))
);

export const flowRtlsRuntimeRoutes = Object.freeze(
  flowRtlsScreenShells.map((shell) =>
    Object.freeze({
      moduleId: shell.moduleId,
      screenId: shell.screenId,
      screenName: shell.screenName,
      route: shell.route,
      screenSlug: shell.route.split('/').at(-1),
      productBehaviorImplemented: false,
      actionsEnabled: false,
      callsApi: false,
      emitsEvents: false,
      performsDatabaseAccess: false,
      performsWorkflowRouting: false,
      performsWriteback: false,
      mockAdapterBoundaryImplemented: true,
      performsRtlsIngestion: false,
      callsVendorRtlsAdapter: false,
      callsAzureIotHub: false,
      readsEdgeGateway: false,
      buffersEdgeEvents: false,
      replaysEvents: false,
      normalizesLocationPings: false,
      computesSemanticLocation: false,
      computesRoomState: false,
      computesAssetState: false,
      computesDwellIntervals: false,
      computesFlowSignals: false,
      publishesLocationEvents: false,
      simulatesLocationEvents: false,
      performsLiveRtlsReads: false,
      performsPatientTracking: false,
      performsIndividualStaffLookup: false,
      performsStaffProductivityScoring: false,
      exposesUnnecessaryPhi: false,
      assignsRooms: false,
      performsOptimizerRoomAssignment: false,
      overridesInfectionShield: false,
      determinesClinicalAppropriateness: false,
      performsClinicalDecisioning: false,
      performsBillingCodingOrClaimActions: false
    })
  )
);

export const flowRtlsRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(flowRtlsRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const flowRtlsShellCatalog = Object.freeze({
  module: getModule('M02'),
  screens: flowRtlsScreenShells,
  routes: Object.freeze(flowRtlsScreenShells.map((shell) => shell.route)),
  operations: m02Operations,
  events: m02Events,
  databaseObjects: m02Tables,
  rbacGrants: m02RbacGrants,
  tests: m02Tests,
  syntheticScenarioIds: m02SyntheticScenarios,
  mockAdapter: flowRtlsMockAdapterContract,
  safety: flowRtlsShellSafety
});

export function getFlowRtlsScreenShell(screenId) {
  return flowRtlsShellsByScreenId[screenId];
}

export function getFlowRtlsRouteShell(routePath) {
  return flowRtlsShellsByRoute[routePath];
}

export function getFlowRtlsRouteShellBySlug(screenSlug) {
  const runtimeRoute = flowRtlsRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getFlowRtlsRouteShell(runtimeRoute.route);
}

export function getFlowRtlsShellsForState(stateKey) {
  if (!flowRtlsStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(flowRtlsScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderFlowRtlsShell(screenId, options = {}) {
  const shell = getFlowRtlsScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!flowRtlsStateKeys.includes(stateKey)) return undefined;

  const stateLabel = stateKey.replaceAll('-', ' ');
  const routeItems = flowRtlsScreenShells
    .map(
      (routeShell) =>
        `<a href="${escapeHtml(routeShell.route)}" data-screen-id="${escapeHtml(routeShell.screenId)}">${escapeHtml(routeShell.screenName)}</a>`
    )
    .join('');
  const stateItems = shell.states
    .map((state) => `<li data-state="${escapeHtml(state.stateKey)}">${escapeHtml(state.stateKey)}</li>`)
    .join('');
  const sourceItems = shell.sourceTrace.testRefs
    .slice(0, 4)
    .map((testRef) => `<li>${escapeHtml(testRef)}</li>`)
    .join('');

  return [
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M02" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M02 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M02 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    `<p>${escapeHtml(stateLabel)} shell state. Product behavior is not implemented.</p>`,
    '<p>All actions are disabled until source-backed implementation, RBAC enforcement, audit logging, RTLS privacy controls, and Flow/RTLS safety tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validateFlowRtlsShellCatalog() {
  const missingScreens = flowRtlsScreenIds.filter((screenId) => !flowRtlsShellsByScreenId[screenId]);
  const missingRoutes = flowRtlsScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = flowRtlsScreenShells
    .filter((shell) => !flowRtlsStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = flowRtlsScreenShells.filter((shell) => !shell.actionSurface.allActionsDisabled).map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      flowRtlsShellSafety.productBehaviorImplemented === false &&
      flowRtlsShellSafety.runtimeShellImplemented === true &&
      missingScreens.length === 0 &&
      missingRoutes.length === 0 &&
      shellsMissingStates.length === 0 &&
      shellsWithEnabledActions.length === 0,
    generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
    missingScreens: Object.freeze(missingScreens),
    missingRoutes: Object.freeze(missingRoutes),
    shellsMissingStates: Object.freeze(shellsMissingStates),
    shellsWithEnabledActions: Object.freeze(shellsWithEnabledActions)
  });
}

export default flowRtlsShellCatalog;
