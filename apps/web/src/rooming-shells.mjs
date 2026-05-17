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

export const roomingShellSafety = Object.freeze({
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
  recordsVitals: false,
  performsScreening: false,
  performsStandingOrders: false,
  performsTelehealthPreRooming: false,
  performsRoomingCompletion: false,
  performsRedFlagTriage: false,
  generatesHandoff: false,
  finalizesHandoff: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlRouting: false
});

export const roomingStateKeys = Object.freeze([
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

export const roomingScreenIds = Object.freeze(['M16-S01', 'M16-S02', 'M16-S03', 'M16-S04', 'M16-S05']);

const componentNamesByArchetype = Object.freeze({
  'command-center': Object.freeze([
    'AppShell',
    'ContextHeader',
    'MetricTile',
    'WorkQueueBoard',
    'DetailDrawer',
    'ActionPanel',
    'AuditTrail',
    'CopilotSidecar',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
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
  ])
});

const layoutZonesByArchetype = Object.freeze({
  'command-center': Object.freeze([
    'Sticky context header with tenant, site, date/session, role, data freshness, and global critical alerts.',
    'Metric tile row summarizing volume, risk, SLA breach, unresolved blockers, and integration health.',
    'Main operational board with prioritized rows/cards and drill-down drawers.',
    'Right-side CopilotSidecar for explanation, draft huddle notes, or recommended next actions.',
    'Bottom audit/event stream showing last high-impact changes.'
  ]),
  'focused-panel': Object.freeze([
    'Compact header showing patient/visit/task context and current state.',
    'Primary panel content with the focused workflow or decision context.',
    'Inline evidence chips, validation messages, and stop/warning banners.',
    'Action footer with save, assign, approve, reject, defer, cancel, or send controls.',
    'Audit mini-timeline showing actor, timestamp, and writeback target.'
  ]),
  'operational-screen': Object.freeze([
    'Context header with tenant, site, date, patient or visit context, and data freshness.',
    'Primary content area with module-specific cards, lists, forms, or visualizations.',
    'Detail drawer for drill-down and source evidence.',
    'Action panel for permitted user actions.',
    'Audit trail and CopilotSidecar where permitted.'
  ])
});

const actionsByArchetype = Object.freeze({
  'command-center': Object.freeze([
    'open priority item',
    'acknowledge alert',
    'drill into metric',
    'assign owner',
    'create huddle item',
    'export permitted summary'
  ]),
  'focused-panel': Object.freeze([
    'review context',
    'edit permitted field',
    'approve',
    'reject',
    'defer',
    'send for review',
    'save audit note'
  ]),
  'operational-screen': Object.freeze([
    'view state',
    'filter',
    'open detail',
    'take permitted action',
    'add note',
    'refresh data'
  ])
});

const roomingStateBehavior = Object.freeze({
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

const roomingGuardrails = Object.freeze([
  'Do not allow mutation when required permission or ABAC context is missing.',
  'Require reason code for future save/send/approve actions affecting clinical, billing, infection-control, privacy, patient communication, or writeback.',
  'Show freshness, source system, and stale/conflict indicators for future integration data.',
  'Keep critical actions disabled until evidence, owner, due time, and review state are complete.',
  'Do not render NP-ready complete when unresolved black-stop criteria, critical safety flags, infection-control blocks, payer notice blocks, or missing source links remain.',
  'Do not complete rooming when safety escalation is unresolved or infection-control room state is not ready.',
  'AI checklist or handoff content must remain draft support with source links, confidence, and human review before insertion or writeback.',
  'This shell does not record vitals, complete screenings, execute standing orders, verify telehealth identity/location, triage red flags, finalize handoffs, emit events, or write back to EHR/PM systems.'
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
  'Rooming shell metadata is limited to RoomingSession, VitalSet, ScreeningResult, StandingOrderAction, TelehealthPreRooming, and NpHandoff source entities.',
  'Future rooming behavior must guide agenda confirmation, vitals, repeat BP protocol, screenings, medication/allergy review, home readings, device data, standing orders, specimens, vaccines, infection precautions, and patient preparation.',
  'Future telehealth pre-rooming must verify identity, location, emergency backup, privacy, consent, interpreter, technology, home vitals, payer telehealth rules, and safe modality escalation.',
  'Future final handoff must be source-linked, staff-verified, concise, and distinguish staff-completed preparation from NP-required clinical decisions and attestations.',
  'This shell does not record vitals, perform screening, execute standing orders, verify telehealth identity/location, complete rooming, triage red flags, generate or finalize handoffs, send patient messages, publish events, or write back to EHR/PM systems.'
]);

const roomingScreens = screens
  .filter((screen) => roomingScreenIds.includes(screen.screenId))
  .sort((left, right) => roomingScreenIds.indexOf(left.screenId) - roomingScreenIds.indexOf(right.screenId));

const m16RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M16').map((route) => [route.screenId, route]));
const m16Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M16'));
const m16Events = Object.freeze(events.filter((event) => event.moduleId === 'M16'));
const m16Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M16' || /^aura\.m16_/u.test(table.name))
);
const m16RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M16'));
const m16Tests = Object.freeze(getTestsForModule('M16'));
const m16BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M16'));
const m16SyntheticScenarios = Object.freeze(getScenariosForModule('M16').map((scenario) => scenario.scenarioId));

function shellStatesFor() {
  return Object.freeze(
    roomingStateKeys.map((stateKey) =>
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
    moduleId: 'M16',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m16Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m16Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m16Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m16RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m16Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m16BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M16',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#M16',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m16RoutesByScreen.get(screen.screenId);
  const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);

  return Object.freeze({
    moduleId: 'M16',
    moduleName: getModule('M16')?.name,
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
      stateBehavior: roomingStateBehavior,
      guardrails: roomingGuardrails,
      primaryActions,
      uiTestCases: Object.freeze([
        `Render ${route?.route} for an authorized static shell and verify all required layout zones and components appear.`,
        `Render ${route?.route} for an unauthorized static shell and verify permission-denied state contains no PHI.`,
        'Simulate stale integration state as static shell metadata and verify high-risk actions remain disabled.'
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
    syntheticScenarioIds: m16SyntheticScenarios,
    safety: roomingShellSafety
  });
}

export const roomingScreenShells = Object.freeze(roomingScreens.map(toShell));
export const roomingShellsByScreenId = Object.freeze(
  Object.fromEntries(roomingScreenShells.map((shell) => [shell.screenId, shell]))
);
export const roomingShellsByRoute = Object.freeze(
  Object.fromEntries(roomingScreenShells.map((shell) => [shell.route, shell]))
);

export const roomingRuntimeRoutes = Object.freeze(
  roomingScreenShells.map((shell) =>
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
      recordsVitals: false,
      performsScreening: false,
      performsStandingOrders: false,
      performsTelehealthPreRooming: false,
      performsRoomingCompletion: false,
      finalizesHandoff: false
    })
  )
);

export const roomingRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(roomingRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const roomingShellCatalog = Object.freeze({
  module: getModule('M16'),
  screens: roomingScreenShells,
  routes: Object.freeze(roomingScreenShells.map((shell) => shell.route)),
  operations: m16Operations,
  events: m16Events,
  databaseObjects: m16Tables,
  rbacGrants: m16RbacGrants,
  tests: m16Tests,
  syntheticScenarioIds: m16SyntheticScenarios,
  safety: roomingShellSafety
});

export function getRoomingScreenShell(screenId) {
  return roomingShellsByScreenId[screenId];
}

export function getRoomingRouteShell(routePath) {
  return roomingShellsByRoute[routePath];
}

export function getRoomingRouteShellBySlug(screenSlug) {
  const runtimeRoute = roomingRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getRoomingRouteShell(runtimeRoute.route);
}

export function getRoomingShellsForState(stateKey) {
  if (!roomingStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(roomingScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderRoomingShell(screenId, options = {}) {
  const shell = getRoomingScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!roomingStateKeys.includes(stateKey)) return undefined;

  const stateLabel = stateKey.replaceAll('-', ' ');
  const routeItems = roomingScreenShells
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
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M16" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M16 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M16 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    `<p>${escapeHtml(stateLabel)} shell state. Product behavior is not implemented.</p>`,
    '<p>All actions are disabled until source-backed implementation, RBAC enforcement, audit logging, and healthcare-safety tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validateRoomingShellCatalog() {
  const missingScreens = roomingScreenIds.filter((screenId) => !roomingShellsByScreenId[screenId]);
  const missingRoutes = roomingScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = roomingScreenShells
    .filter((shell) => !roomingStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = roomingScreenShells.filter((shell) => !shell.actionSurface.allActionsDisabled).map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      roomingShellSafety.productBehaviorImplemented === false &&
      roomingShellSafety.runtimeShellImplemented === true &&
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

export default roomingShellCatalog;
