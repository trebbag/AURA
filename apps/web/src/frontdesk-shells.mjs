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

export const frontDeskShellSafety = Object.freeze({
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
  performsIdentityVerification: false,
  performsEligibilityDecisioning: false,
  performsFinancialCounseling: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlRouting: false
});

export const frontDeskStateKeys = Object.freeze([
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

export const frontDeskScreenIds = Object.freeze(['M08-S01', 'M08-S02', 'M08-S03', 'M08-S04', 'M08-S05']);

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
  'work-queue': Object.freeze([
    'Filter bar with role, owner, status, priority, service line, visit type, payer, site, date, and readiness state.',
    'Queue board or data grid with saved views and SLA heat indicators.',
    'Task/detail drawer with evidence, source links, comments, attachments, and action history.',
    'Bulk action toolbar that appears only when selected items share the same permitted action.',
    'Escalation and handoff panel for assigning named owners and due times.'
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
  'work-queue': Object.freeze([
    'claim task',
    'assign task',
    'change priority',
    'add note',
    'request evidence',
    'complete task',
    'escalate overdue item'
  ])
});

const frontDeskStateBehavior = Object.freeze({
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

const frontDeskGuardrails = Object.freeze([
  'Do not allow mutation when required permission or ABAC context is missing.',
  'Require reason code for future save/send/approve actions affecting clinical, billing, infection-control, privacy, patient communication, or writeback.',
  'Show freshness, source system, and stale/conflict indicators for future integration data.',
  'Keep critical actions disabled until evidence, owner, due time, and review state are complete.',
  'Mask PHI by default in list views and require explicit context for sensitive details, break-glass, or caregiver/ROI changes.',
  'Prevent humiliating or coercive financial interactions by routing complex balances or assistance needs to financial counselor workflows in future behavior only.',
  'Identity verification, eligibility recheck, consent capture, check-in completion, patient messages, event publication, and EHR/PM writeback remain unimplemented in this shell.'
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
  'FrontDesk shell metadata is limited to RegistrationPacket, IdentityVerification, DemographicUpdate, ConsentStatus, CheckInEvent, and FrontDeskException source entities.',
  'Future check-in behavior must verify identity, coverage, forms, consent, copay/estimate status, interpreter, infection screen, and patient agenda before clinical flow starts.',
  'Future exceptions must route inactive coverage, missing authorization, missing consent, wrong visit type, missing interpreter, or patient distress through respectful scripts and named owners.',
  'This shell does not verify identity, perform eligibility checks, collect financial information, capture consent, send patient messages, publish events, or write back to EHR/PM systems.'
]);

const frontDeskScreens = screens
  .filter((screen) => frontDeskScreenIds.includes(screen.screenId))
  .sort((left, right) => frontDeskScreenIds.indexOf(left.screenId) - frontDeskScreenIds.indexOf(right.screenId));

const m08RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M08').map((route) => [route.screenId, route]));
const m08Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M08'));
const m08Events = Object.freeze(events.filter((event) => event.moduleId === 'M08'));
const m08Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M08' || /^aura\.m08_/u.test(table.name))
);
const m08RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M08'));
const m08Tests = Object.freeze(getTestsForModule('M08'));
const m08BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M08'));
const m08SyntheticScenarios = Object.freeze(getScenariosForModule('M08').map((scenario) => scenario.scenarioId));

function shellStatesFor() {
  return Object.freeze(
    frontDeskStateKeys.map((stateKey) =>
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
    moduleId: 'M08',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m08Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m08Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m08Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m08RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m08Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m08BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M08',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#M08',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m08RoutesByScreen.get(screen.screenId);
  const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);

  return Object.freeze({
    moduleId: 'M08',
    moduleName: getModule('M08')?.name,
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
      stateBehavior: frontDeskStateBehavior,
      guardrails: frontDeskGuardrails,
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
    syntheticScenarioIds: m08SyntheticScenarios,
    safety: frontDeskShellSafety
  });
}

export const frontDeskScreenShells = Object.freeze(frontDeskScreens.map(toShell));
export const frontDeskShellsByScreenId = Object.freeze(
  Object.fromEntries(frontDeskScreenShells.map((shell) => [shell.screenId, shell]))
);
export const frontDeskShellsByRoute = Object.freeze(
  Object.fromEntries(frontDeskScreenShells.map((shell) => [shell.route, shell]))
);

export const frontDeskRuntimeRoutes = Object.freeze(
  frontDeskScreenShells.map((shell) =>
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
      performsIdentityVerification: false,
      performsEligibilityDecisioning: false,
      performsFinancialCounseling: false
    })
  )
);

export const frontDeskRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(frontDeskRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const frontDeskShellCatalog = Object.freeze({
  module: getModule('M08'),
  screens: frontDeskScreenShells,
  routes: Object.freeze(frontDeskScreenShells.map((shell) => shell.route)),
  operations: m08Operations,
  events: m08Events,
  databaseObjects: m08Tables,
  rbacGrants: m08RbacGrants,
  tests: m08Tests,
  syntheticScenarioIds: m08SyntheticScenarios,
  safety: frontDeskShellSafety
});

export function getFrontDeskScreenShell(screenId) {
  return frontDeskShellsByScreenId[screenId];
}

export function getFrontDeskRouteShell(routePath) {
  return frontDeskShellsByRoute[routePath];
}

export function getFrontDeskRouteShellBySlug(screenSlug) {
  const runtimeRoute = frontDeskRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getFrontDeskRouteShell(runtimeRoute.route);
}

export function getFrontDeskShellsForState(stateKey) {
  if (!frontDeskStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(frontDeskScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderFrontDeskShell(screenId, options = {}) {
  const shell = getFrontDeskScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!frontDeskStateKeys.includes(stateKey)) return undefined;

  const stateLabel = stateKey.replaceAll('-', ' ');
  const routeItems = frontDeskScreenShells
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
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M08" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M08 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M08 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    `<p>${escapeHtml(stateLabel)} shell state. Product behavior is not implemented.</p>`,
    '<p>All actions are disabled until source-backed implementation, RBAC enforcement, audit logging, and healthcare-safety tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validateFrontDeskShellCatalog() {
  const missingScreens = frontDeskScreenIds.filter((screenId) => !frontDeskShellsByScreenId[screenId]);
  const missingRoutes = frontDeskScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = frontDeskScreenShells
    .filter((shell) => !frontDeskStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = frontDeskScreenShells.filter((shell) => !shell.actionSurface.allActionsDisabled).map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      frontDeskShellSafety.productBehaviorImplemented === false &&
      frontDeskShellSafety.runtimeShellImplemented === true &&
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

export default frontDeskShellCatalog;
