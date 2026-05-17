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

export const revCycleShellSafety = Object.freeze({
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
  performsEligibilityChecks: false,
  generatesEstimates: false,
  generatesGoodFaithEstimates: false,
  collectsPayments: false,
  createsPaymentPlans: false,
  routesFinancialAssistance: false,
  performsPayerNoticeDecisioning: false,
  performsMedicalNecessityDecisioning: false,
  finalizesCharges: false,
  finalizesCodes: false,
  submitsClaims: false,
  performsCollectionsPressure: false,
  deniesCare: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false
});

export const revCycleStateKeys = Object.freeze([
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

export const revCycleScreenIds = Object.freeze(['M11-S01', 'M11-S02', 'M11-S03', 'M11-S04', 'M11-S05']);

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
  'work-queue': Object.freeze([
    'Filter bar with role, owner, status, priority, service line, visit type, payer, site, date, and readiness state.',
    'Queue board or data grid with saved views and SLA heat indicators.',
    'Task/detail drawer with evidence, source links, comments, attachments, and action history.',
    'Bulk action toolbar that appears only when selected items share the same permitted action.',
    'Escalation and handoff panel for assigning named owners and due times.'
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
  'work-queue': Object.freeze([
    'claim task',
    'assign task',
    'change priority',
    'add note',
    'request evidence',
    'complete task',
    'escalate overdue item'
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

const revCycleStateBehavior = Object.freeze({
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

const revCycleGuardrails = Object.freeze([
  'Do not allow mutation when required permission or ABAC context is missing.',
  'Require reason code for future save/send/approve actions affecting billing, privacy, patient communication, payer workflow, or writeback.',
  'Show freshness, source system, and stale/conflict indicators for future payer, clearinghouse, payment processor, PM, and FHIR coverage data.',
  'Keep critical financial, billing, payer, coding, charge, medical-necessity, notice, and patient-facing controls disabled until required evidence, owner, due time, and human review state are complete.',
  'Display financial, billing, payer, coding, charge, or patient-responsibility controls as draft/review-needed until approved by an authorized human.',
  'Do not finalize codes, charges, claims, medical necessity, diagnosis, patient financial obligation, payer notice, payment plan, or denial of care from this front end shell.',
  'Prevent coercive collection instructions, collections pressure, duplicate billing, upcoding, unnecessary care, or blocking medically necessary urgent care because of payment friction.',
  'AI-drafted outputs are source-linked draft support only and must not deliver final financial, legal, billing, coding, medical-necessity, or patient-obligation conclusions.'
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
  'RevCycle shell metadata is limited to EligibilityCheck, BenefitSnapshot, Estimate, GoodFaithEstimate, PaymentIntent, FinancialAssistanceScreen, and RcmException source entities.',
  'Future revenue readiness behavior must show eligibility, benefits, network, PCP assignment, COB, copay, deductible, coinsurance, out-of-pocket, carve-out, telehealth, lab-network, payer-specific benefits, estimates, GFEs, notices, payment status, and financial-assistance prompts only when source-backed.',
  'Future patient-facing financial communication must remain respectful, noncoercive, source-linked, and human-reviewed before sending.',
  'This shell does not run eligibility, generate estimates or GFEs, collect payments, create payment plans, route financial assistance, decide payer notices, finalize codes/charges/claims, submit claims, send patient messages, publish events, or write back to EHR/PM systems.'
]);

const revCycleScreens = screens
  .filter((screen) => revCycleScreenIds.includes(screen.screenId))
  .sort((left, right) => revCycleScreenIds.indexOf(left.screenId) - revCycleScreenIds.indexOf(right.screenId));

const m11RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M11').map((route) => [route.screenId, route]));
const m11Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M11'));
const m11Events = Object.freeze(events.filter((event) => event.moduleId === 'M11'));
const m11Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M11' || /^aura\.m11_/u.test(table.name))
);
const m11RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M11'));
const m11Tests = Object.freeze(getTestsForModule('M11'));
const m11BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M11'));
const m11SyntheticScenarios = Object.freeze(getScenariosForModule('M11').map((scenario) => scenario.scenarioId));

function shellStatesFor() {
  return Object.freeze(
    revCycleStateKeys.map((stateKey) =>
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
    moduleId: 'M11',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m11Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m11Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m11Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m11RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m11Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m11BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M11',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#M11',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m11RoutesByScreen.get(screen.screenId);
  const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);

  return Object.freeze({
    moduleId: 'M11',
    moduleName: getModule('M11')?.name,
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
      stateBehavior: revCycleStateBehavior,
      guardrails: revCycleGuardrails,
      primaryActions,
      uiTestCases: Object.freeze([
        `Render ${route?.route} for an authorized static shell and verify all required layout zones and components appear.`,
        `Render ${route?.route} for an unauthorized static shell and verify permission-denied state contains no PHI.`,
        'Simulate stale payer/payment integration state as static shell metadata and verify high-risk actions remain disabled.'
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
    syntheticScenarioIds: m11SyntheticScenarios,
    safety: revCycleShellSafety
  });
}

export const revCycleScreenShells = Object.freeze(revCycleScreens.map(toShell));
export const revCycleShellsByScreenId = Object.freeze(
  Object.fromEntries(revCycleScreenShells.map((shell) => [shell.screenId, shell]))
);
export const revCycleShellsByRoute = Object.freeze(
  Object.fromEntries(revCycleScreenShells.map((shell) => [shell.route, shell]))
);

export const revCycleRuntimeRoutes = Object.freeze(
  revCycleScreenShells.map((shell) =>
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
      performsEligibilityChecks: false,
      generatesEstimates: false,
      generatesGoodFaithEstimates: false,
      collectsPayments: false,
      createsPaymentPlans: false,
      routesFinancialAssistance: false,
      performsPayerNoticeDecisioning: false,
      finalizesCharges: false,
      submitsClaims: false,
      performsCollectionsPressure: false,
      deniesCare: false
    })
  )
);

export const revCycleRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(revCycleRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const revCycleShellCatalog = Object.freeze({
  module: getModule('M11'),
  screens: revCycleScreenShells,
  routes: Object.freeze(revCycleScreenShells.map((shell) => shell.route)),
  operations: m11Operations,
  events: m11Events,
  databaseObjects: m11Tables,
  rbacGrants: m11RbacGrants,
  tests: m11Tests,
  syntheticScenarioIds: m11SyntheticScenarios,
  safety: revCycleShellSafety
});

export function getRevCycleScreenShell(screenId) {
  return revCycleShellsByScreenId[screenId];
}

export function getRevCycleRouteShell(routePath) {
  return revCycleShellsByRoute[routePath];
}

export function getRevCycleRouteShellBySlug(screenSlug) {
  const runtimeRoute = revCycleRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getRevCycleRouteShell(runtimeRoute.route);
}

export function getRevCycleShellsForState(stateKey) {
  if (!revCycleStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(revCycleScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderRevCycleShell(screenId, options = {}) {
  const shell = getRevCycleScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!revCycleStateKeys.includes(stateKey)) return undefined;

  const stateLabel = stateKey.replaceAll('-', ' ');
  const routeItems = revCycleScreenShells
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
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M11" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M11 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M11 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    `<p>${escapeHtml(stateLabel)} shell state. Product behavior is not implemented.</p>`,
    '<p>All actions are disabled until source-backed implementation, RBAC enforcement, audit logging, and revenue-compliance tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validateRevCycleShellCatalog() {
  const missingScreens = revCycleScreenIds.filter((screenId) => !revCycleShellsByScreenId[screenId]);
  const missingRoutes = revCycleScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = revCycleScreenShells
    .filter((shell) => !revCycleStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = revCycleScreenShells.filter((shell) => !shell.actionSurface.allActionsDisabled).map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      revCycleShellSafety.productBehaviorImplemented === false &&
      revCycleShellSafety.runtimeShellImplemented === true &&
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

export default revCycleShellCatalog;
