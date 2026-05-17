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

export const infectionShieldShellSafety = Object.freeze({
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
  performsInfectionRiskScreening: false,
  performsDirectRoomingDecisioning: false,
  performsRoomAssignment: false,
  releasesRooms: false,
  createsCleaningTasks: false,
  verifiesRoomCleanState: false,
  startsContactTimeTimers: false,
  completesContactTime: false,
  confirmsPpeReadiness: false,
  updatesPpeInventory: false,
  recordsEquipmentCleaning: false,
  performsExposureReconstruction: false,
  calculatesExposureWindows: false,
  usesStaffLocationAnalytics: false,
  sendsPatientArrivalInstructions: false,
  overridesInfectionControlPolicy: false,
  determinesClinicalAppropriateness: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false
});

export const infectionShieldStateKeys = Object.freeze([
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

export const infectionShieldScreenIds = Object.freeze(['M14-S01', 'M14-S02', 'M14-S03', 'M14-S04', 'M14-S05']);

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
    'block unsafe room release',
    'confirm PPE readiness',
    'create cleaning task'
  ]),
  authoring: Object.freeze([
    'create draft',
    'save draft',
    'validate configuration',
    'simulate impact',
    'request approval',
    'publish approved version',
    'view diff',
    'block unsafe room release',
    'confirm PPE readiness',
    'create cleaning task'
  ]),
  'focused-panel': Object.freeze([
    'review context',
    'edit permitted field',
    'approve',
    'reject',
    'defer',
    'send for review',
    'save audit note',
    'block unsafe room release',
    'confirm PPE readiness',
    'create cleaning task'
  ]),
  'analysis-viewer': Object.freeze([
    'filter view',
    'open source evidence',
    'compare sources',
    'pin finding',
    'create task from finding',
    'export permitted evidence',
    'block unsafe room release',
    'confirm PPE readiness',
    'create cleaning task'
  ])
});

const infectionShieldStateBehavior = Object.freeze({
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

const infectionShieldGuardrails = Object.freeze([
  'Do not allow mutation when required permission or ABAC context is missing.',
  'Require reason code for future save/send/approve actions affecting clinical, infection-control, privacy, patient communication, EHR writeback, payer workflow, room release, exposure reconstruction, or AI-generated content.',
  'Show freshness, source system, and stale/conflict indicators for future RTLS, EVS/cleaning, inventory/PPE, patient forms, FHIR Observation/Condition/Task, edge sensor, and room/equipment state data.',
  'Keep critical infection-control, room/equipment release, direct-rooming, patient-facing, PPE, cleaning, contact-time, exposure, staff-location, and writeback controls disabled until required evidence, owner, due time, policy state, and human review state are complete.',
  'Do not screen infection risk, determine direct-rooming, convert visits to telehealth, assign rooms, release rooms, create cleaning tasks, verify room clean state, or confirm PPE readiness from this shell.',
  'Do not reconstruct exposure windows, use staff-location analytics, calculate contact overlap, publish exposure findings, or export exposure evidence from this shell.',
  'Do not override infection-control policy, cleaning contact-time requirements, isolation compatibility, room/equipment blocks, PPE requirements, or site exception rules from this shell.',
  'Do not send masking, direct-rooming, telehealth conversion, arrival-routing, or other patient-facing instructions from this shell.',
  'Do not use staff location for punitive productivity scoring; future staff-location analytics must be privacy-preserving, role-restricted, and audited.',
  'AI-drafted outputs are source-linked draft support only and must not override protocol, release a room, determine infection-control clearance, route a patient, send messages, or finalize exposure conclusions without rule and human review.'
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
  'InfectionShield shell metadata is limited to InfectionScreen, PrecautionLevel, RoomCleanState, CleaningTask, PpeRequirement, EquipmentCleanState, and ExposureWindow source entities.',
  'Future InfectionShield behavior must show infection-control state, room/equipment clean state, contact-time status, PPE state, isolation compatibility, source evidence, task owner, blocked actions, policy basis, data freshness, and audit context only when source-backed.',
  'Future direct-rooming and room-release behavior must preserve flow readiness separately from infection-control readiness and fail safe when source freshness, contact time, PPE state, cleaning state, exception policy, or approval state is incomplete.',
  'Future exposure reconstruction must be restricted to infection-prevention-authorized roles and audit access to patients, staff, rooms, equipment, and cleaning-event history.',
  'This shell does not screen patients, determine direct-rooming, assign or release rooms, create cleaning tasks, verify cleaning, start or complete contact-time timers, confirm PPE readiness, update inventory, record equipment cleaning, reconstruct exposure windows, publish events, send patient instructions, use staff-location analytics, override infection-control policy, or write back to EHR/PM systems.'
]);

const infectionShieldScreens = screens
  .filter((screen) => infectionShieldScreenIds.includes(screen.screenId))
  .sort((left, right) => infectionShieldScreenIds.indexOf(left.screenId) - infectionShieldScreenIds.indexOf(right.screenId));

const m14RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M14').map((route) => [route.screenId, route]));
const m14Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M14'));
const m14Events = Object.freeze(events.filter((event) => event.moduleId === 'M14'));
const m14Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M14' || /^aura\.m14_/u.test(table.name))
);
const m14RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M14'));
const m14Tests = Object.freeze(getTestsForModule('M14'));
const m14BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M14'));
const m14SyntheticScenarios = Object.freeze(getScenariosForModule('M14').map((scenario) => scenario.scenarioId));

function shellStatesFor() {
  return Object.freeze(
    infectionShieldStateKeys.map((stateKey) =>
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
    moduleId: 'M14',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m14Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m14Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m14Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m14RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m14Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m14BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M14',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#M14',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m14RoutesByScreen.get(screen.screenId);
  const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);

  return Object.freeze({
    moduleId: 'M14',
    moduleName: getModule('M14')?.name,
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
      stateBehavior: infectionShieldStateBehavior,
      guardrails: infectionShieldGuardrails,
      primaryActions,
      uiTestCases: Object.freeze([
        `Render ${route?.route} for an authorized static shell and verify all required layout zones and components appear.`,
        `Render ${route?.route} for an unauthorized static shell and verify permission-denied state contains no PHI.`,
        'Simulate stale RTLS, EVS/cleaning, inventory/PPE, patient form, FHIR, or edge-sensor state as static shell metadata and verify high-risk actions remain disabled.'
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
    syntheticScenarioIds: m14SyntheticScenarios,
    safety: infectionShieldShellSafety
  });
}

export const infectionShieldScreenShells = Object.freeze(infectionShieldScreens.map(toShell));
export const infectionShieldShellsByScreenId = Object.freeze(
  Object.fromEntries(infectionShieldScreenShells.map((shell) => [shell.screenId, shell]))
);
export const infectionShieldShellsByRoute = Object.freeze(
  Object.fromEntries(infectionShieldScreenShells.map((shell) => [shell.route, shell]))
);

export const infectionShieldRuntimeRoutes = Object.freeze(
  infectionShieldScreenShells.map((shell) =>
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
      performsInfectionRiskScreening: false,
      performsDirectRoomingDecisioning: false,
      performsRoomAssignment: false,
      releasesRooms: false,
      createsCleaningTasks: false,
      verifiesRoomCleanState: false,
      startsContactTimeTimers: false,
      completesContactTime: false,
      confirmsPpeReadiness: false,
      updatesPpeInventory: false,
      recordsEquipmentCleaning: false,
      performsExposureReconstruction: false,
      calculatesExposureWindows: false,
      usesStaffLocationAnalytics: false,
      sendsPatientArrivalInstructions: false,
      overridesInfectionControlPolicy: false,
      determinesClinicalAppropriateness: false
    })
  )
);

export const infectionShieldRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(infectionShieldRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const infectionShieldShellCatalog = Object.freeze({
  module: getModule('M14'),
  screens: infectionShieldScreenShells,
  routes: Object.freeze(infectionShieldScreenShells.map((shell) => shell.route)),
  operations: m14Operations,
  events: m14Events,
  databaseObjects: m14Tables,
  rbacGrants: m14RbacGrants,
  tests: m14Tests,
  syntheticScenarioIds: m14SyntheticScenarios,
  safety: infectionShieldShellSafety
});

export function getInfectionShieldScreenShell(screenId) {
  return infectionShieldShellsByScreenId[screenId];
}

export function getInfectionShieldRouteShell(routePath) {
  return infectionShieldShellsByRoute[routePath];
}

export function getInfectionShieldRouteShellBySlug(screenSlug) {
  const runtimeRoute = infectionShieldRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getInfectionShieldRouteShell(runtimeRoute.route);
}

export function getInfectionShieldShellsForState(stateKey) {
  if (!infectionShieldStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(infectionShieldScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderInfectionShieldShell(screenId, options = {}) {
  const shell = getInfectionShieldScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!infectionShieldStateKeys.includes(stateKey)) return undefined;

  const stateLabel = stateKey.replaceAll('-', ' ');
  const routeItems = infectionShieldScreenShells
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
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M14" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M14 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M14 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    `<p>${escapeHtml(stateLabel)} shell state. Product behavior is not implemented.</p>`,
    '<p>All actions are disabled until source-backed implementation, RBAC enforcement, audit logging, and infection-control safety tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validateInfectionShieldShellCatalog() {
  const missingScreens = infectionShieldScreenIds.filter((screenId) => !infectionShieldShellsByScreenId[screenId]);
  const missingRoutes = infectionShieldScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = infectionShieldScreenShells
    .filter((shell) => !infectionShieldStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = infectionShieldScreenShells.filter((shell) => !shell.actionSurface.allActionsDisabled).map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      infectionShieldShellSafety.productBehaviorImplemented === false &&
      infectionShieldShellSafety.runtimeShellImplemented === true &&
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

export default infectionShieldShellCatalog;
