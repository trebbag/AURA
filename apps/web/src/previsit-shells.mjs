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

export const preVisitShellSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  runtimeAppImplemented: true,
  runtimeShellImplemented: true,
  nextRuntimeAdded: true,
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
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlRouting: false,
  performsSupervisionDecisioning: false
});

export const preVisitStateKeys = Object.freeze([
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

export const preVisitScreenIds = Object.freeze(['M07-S01', 'M07-S02', 'M07-S03', 'M07-S04', 'M07-S05']);

const componentNamesByArchetype = Object.freeze({
  'command-center': Object.freeze([
    'AppShell',
    'ContextHeader',
    'CommandPalette',
    'MetricTile',
    'DetailDrawer',
    'ApprovalPanel',
    'CopilotSidecar',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'Timeline'
  ]),
  'work-queue': Object.freeze([
    'AppShell',
    'ContextHeader',
    'CommandPalette',
    'WorkQueueBoard',
    'DetailDrawer',
    'ApprovalPanel',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'Timeline'
  ]),
  authoring: Object.freeze([
    'AppShell',
    'ContextHeader',
    'CommandPalette',
    'DetailDrawer',
    'ApprovalPanel',
    'CopilotSidecar',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'Timeline'
  ])
});

export const preVisitScreenDetailBlueprintsById = Object.freeze({
  'M07-S01': Object.freeze({
    sourceStatus: 'source-specified-static-detail',
    productBehaviorImplemented: false,
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M07-S01',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#Screen-Pre-Visit-Command-Center'
    ]),
    requiredLayoutZones: Object.freeze([
      'Sticky context header with tenant, site, date/session, role, data freshness, and global critical alerts.',
      'Metric tile row summarizing volume, risk, SLA breach, unresolved blockers, and integration health.',
      'Main operational board with prioritized rows/cards and drill-down drawers.',
      'Right-side CopilotSidecar for explanation, draft huddle notes, or recommended next actions.',
      'Bottom audit/event stream showing last high-impact changes.'
    ]),
    viewModelFields: Object.freeze([
      'screenContext',
      'filters',
      'summaryMetrics',
      'items',
      'selectedItem',
      'approvalContext',
      'copilotContext'
    ]),
    dataRequirements: Object.freeze([
      'Screen must load from an API projection optimized for the screen rather than querying raw tables directly.',
      'Projection must include last_refreshed_at, source_freshness, data_confidence, readiness_components, open_tasks, blocking_stops, and audit_ref.',
      'All patient identifiers must honor role, consent, tenant, and minimum-necessary policy before future operational data is displayed.'
    ]),
    stateBehavior: Object.freeze({
      loading: 'Render skeletons for header, filters, primary content, and detail drawer; do not show stale PHI without a stale-data banner.',
      empty: 'Explain whether no records exist, filters are too narrow, access is limited, or an integration has not returned data yet.',
      ready: 'Show permitted primary actions, filters, source links, and audit history only after current data freshness is known.',
      'needs-review': 'Display review banner, required reviewer role, reason, due time, and blocked actions until review completes.',
      'human-review-required': 'Show draft action, evidence, impact, writeback target, and approval panel; disable finalization until approval.',
      'integration-stale': 'Show source, last refresh, affected actions, and prevent high-risk writeback until refreshed or exception-approved.',
      'offline-degraded': 'Allow only explicitly configured cached read-only or low-risk draft actions; block irreversible actions.',
      'permission-denied': 'Show a non-PHI denial message, missing permission category, and access request route only when policy allows.',
      error: 'Show recoverable error details, retry, contact support, correlation ID, and preserve unsaved input where safe.'
    }),
    guardrails: Object.freeze([
      'Do not allow mutation when required permission or ABAC context is missing.',
      'Require reason code for future save/send/approve actions affecting clinical, billing, infection-control, privacy, patient communication, or writeback.',
      'Show freshness, source system, and stale/conflict indicators for future integration data.',
      'Keep critical actions disabled until evidence, owner, due time, and review state are complete.',
      'Do not render NP-ready complete while unresolved black-stop criteria, safety flags, infection-control blocks, payer notice blocks, or missing source links remain.'
    ]),
    primaryActions: Object.freeze([
      'open priority item',
      'acknowledge alert',
      'drill into metric',
      'assign owner',
      'create huddle item',
      'export permitted summary'
    ]),
    uiTestCases: Object.freeze([
      'Render authorized static shell and verify required layout zones and components appear.',
      'Render permission-denied state and verify it contains no PHI.',
      'Simulate stale integration state as static shell metadata and verify high-risk actions remain disabled.'
    ])
  })
});

const m07Screens = screens
  .filter((screen) => preVisitScreenIds.includes(screen.screenId))
  .sort((left, right) => preVisitScreenIds.indexOf(left.screenId) - preVisitScreenIds.indexOf(right.screenId));

const m07RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M07').map((route) => [route.screenId, route]));
const m07Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M07'));
const m07Events = Object.freeze(events.filter((event) => event.moduleId === 'M07'));
const m07Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M07' || /^aura\.m07_/u.test(table.name))
);
const m07RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M07'));
const m07Tests = Object.freeze(getTestsForModule('M07'));
const m07BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M07'));
const m07SyntheticScenarios = Object.freeze(getScenariosForModule('M07').map((scenario) => scenario.scenarioId));

function shellStatesFor(screen) {
  return Object.freeze(
    preVisitStateKeys.map((stateKey) =>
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
    moduleId: 'M07',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m07Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m07Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m07Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m07RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m07Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m07BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Component_Registry_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m07RoutesByScreen.get(screen.screenId);

  return Object.freeze({
    moduleId: 'M07',
    moduleName: getModule('M07')?.name,
    screenId: screen.screenId,
    screenName: screen.screenName,
    route: route?.route,
    archetype: screen.archetype,
    primaryUsers: Object.freeze([...(screen.primaryUsers ?? [])]),
    layoutZones: Object.freeze([...(screen.layoutZones ?? [])]),
    componentNames: componentNamesByArchetype[screen.archetype] ?? Object.freeze(['AppShell', 'ContextHeader']),
    viewEntities: Object.freeze([...(screen.viewEntities ?? [])]),
    apiDependencies: Object.freeze([...(screen.apiDependencies ?? [])]),
    eventNames: Object.freeze([...(screen.eventNames ?? [])]),
    validationRules: Object.freeze([...(screen.validationRules ?? [])]),
    states: shellStatesFor(screen),
    detailBlueprint: preVisitScreenDetailBlueprintsById[screen.screenId],
    acceptanceCriteria: Object.freeze([...(screen.acceptanceCriteria ?? [])]),
    actionSurface: Object.freeze({
      primaryActions: Object.freeze([...(screen.primaryActions ?? [])]),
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
    syntheticScenarioIds: m07SyntheticScenarios,
    safety: preVisitShellSafety
  });
}

export const preVisitScreenShells = Object.freeze(m07Screens.map(toShell));
export const preVisitShellsByScreenId = Object.freeze(
  Object.fromEntries(preVisitScreenShells.map((shell) => [shell.screenId, shell]))
);
export const preVisitShellsByRoute = Object.freeze(
  Object.fromEntries(preVisitScreenShells.map((shell) => [shell.route, shell]))
);

export const preVisitRuntimeRoutes = Object.freeze(
  preVisitScreenShells.map((shell) =>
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
      performsWriteback: false
    })
  )
);

export const preVisitRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(preVisitRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const preVisitShellCatalog = Object.freeze({
  module: getModule('M07'),
  screens: preVisitScreenShells,
  routes: Object.freeze(preVisitScreenShells.map((shell) => shell.route)),
  operations: m07Operations,
  events: m07Events,
  databaseObjects: m07Tables,
  rbacGrants: m07RbacGrants,
  tests: m07Tests,
  syntheticScenarioIds: m07SyntheticScenarios,
  safety: preVisitShellSafety
});

export function getPreVisitScreenShell(screenId) {
  return preVisitShellsByScreenId[screenId];
}

export function getPreVisitRouteShell(routePath) {
  return preVisitShellsByRoute[routePath];
}

export function getPreVisitRouteShellBySlug(screenSlug) {
  const runtimeRoute = preVisitRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getPreVisitRouteShell(runtimeRoute.route);
}

export function getPreVisitShellsForState(stateKey) {
  if (!preVisitStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(preVisitScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderPreVisitShell(screenId, options = {}) {
  const shell = getPreVisitScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!preVisitStateKeys.includes(stateKey)) return undefined;

  const stateLabel = stateKey.replaceAll('-', ' ');
  const routeItems = preVisitScreenShells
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
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M07" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M07 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M07 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    `<p>${escapeHtml(stateLabel)} shell state. Product behavior is not implemented.</p>`,
    '<p>All actions are disabled until source-backed implementation, RBAC enforcement, audit logging, and healthcare-safety tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validatePreVisitShellCatalog() {
  const missingScreens = preVisitScreenIds.filter((screenId) => !preVisitShellsByScreenId[screenId]);
  const missingRoutes = preVisitScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = preVisitScreenShells
    .filter((shell) => !preVisitStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = preVisitScreenShells.filter((shell) => !shell.actionSurface.allActionsDisabled).map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      preVisitShellSafety.productBehaviorImplemented === false &&
      preVisitShellSafety.runtimeShellImplemented === true &&
      preVisitShellSafety.nextRuntimeAdded === true &&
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

export default preVisitShellCatalog;
