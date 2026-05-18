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

export const readinessGraphShellSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  runtimeAppImplemented: true,
  runtimeShellImplemented: true,
  containsPhi: false,
  containsSecrets: false,
  performsAuthorization: false,
  enforcesRbac: false,
  enforcesAbac: false,
  performsValidation: false,
  callsApi: false,
  createsVisitGraphs: false,
  mutatesVisitGraphs: false,
  createsReadinessScores: false,
  updatesReadinessScores: false,
  calculatesReadinessScores: false,
  dissectsReadinessScores: false,
  createsReadinessDomains: false,
  evaluatesReadinessDomains: false,
  createsBlockingIssues: false,
  resolvesBlockingIssues: false,
  addsSourceLinks: false,
  validatesSourceLinks: false,
  calculatesConfidenceScores: false,
  createsDecisionNeededRecords: false,
  locksReadiness: false,
  unlocksReadiness: false,
  performsDatabaseAccess: false,
  persistsAuditLog: false,
  emitsEvents: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  callsExternalIntegrations: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  determinesMedicalNecessity: false,
  placesOrders: false,
  deniesCare: false,
  overridesInfectionControl: false,
  performsAiBehavior: false
});

export const readinessGraphStaticBoundary = Object.freeze({
  moduleId: 'M03',
  sourceStatus: 'source-specified-static-readiness-graph-shell',
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  graphMutationEnabled: false,
  readinessScoringEnabled: false,
  readinessLockEnabled: false,
  blockingIssueMutationEnabled: false,
  sourceLinkMutationEnabled: false,
  confidenceCalculationEnabled: false,
  decisionNeededMutationEnabled: false,
  auditPersistenceEnabled: false,
  eventEmissionEnabled: false,
  workflowRoutingEnabled: false,
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M03',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M03',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M03',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M03',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M03',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M03',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M03',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
    'docs/generated/build-ledger.md'
  ])
});

export const readinessGraphStateKeys = Object.freeze([
  'loading',
  'empty',
  'ready',
  'needs-review',
  'human-review-required',
  'graph-unavailable',
  'source-link-missing',
  'confidence-unknown',
  'blocking-issue-unresolved',
  'readiness-lock-disabled',
  'dependency-unresolved',
  'permission-denied',
  'error'
]);

export const readinessGraphScreenIds = Object.freeze(['M03-S01', 'M03-S02', 'M03-S03', 'M03-S04', 'M03-S05']);

const componentNamesByArchetype = Object.freeze({
  'analysis-viewer': Object.freeze([
    'AppShell',
    'ContextHeader',
    'FilterBar',
    'SavedViewSelector',
    'GraphCanvas',
    'Timeline',
    'DetailDrawer',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
  ]),
  'focused-panel': Object.freeze([
    'AppShell',
    'ContextHeader',
    'DetailDrawer',
    'ValidationPanel',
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
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
  ])
});

const layoutZonesByArchetype = Object.freeze({
  'analysis-viewer': Object.freeze([
    'Context header with tenant, site, visit, module, source freshness, readiness-lock state, and disabled-runtime status.',
    'Read-only graph or timeline canvas for VisitGraph, ReadinessScore, ReadinessDomain, BlockingIssue, SourceLink, ConfidenceScore, and DecisionNeeded metadata.',
    'Layer and filter controls for source artifact, module, readiness domain, dependency, confidence state, blocker state, and review state rendered as static selectors only.',
    'Evidence drawer with source provenance, related backlog IDs, related test refs, unresolved dependencies, and future review requirements.',
    'Export, score, lock, unlock, create blocker, add source link, and writeback controls rendered disabled until explicit RBAC, audit, scoring, and safety tests exist.'
  ]),
  'focused-panel': Object.freeze([
    'Context header with selected visit-graph object, readiness domain, source freshness, confidence state, and disabled-runtime status.',
    'Focused detail panel for readiness-score, stop/warning, blocking-issue, source-link, confidence-score, and decision-needed metadata only.',
    'Source and dependency evidence list with source artifact, owning module, unresolved dependency, and future review placeholders.',
    'Disabled action panel for recalculate, dissect, resolve blocker, add evidence, request NP decision, lock readiness, and save audit note controls.',
    'Safety banner showing readiness scoring, stop logic, clinical decisions, billing readiness, workflow routing, event emission, and writeback are disabled.'
  ]),
  'operational-screen': Object.freeze([
    'Filter bar for tenant, site, visit type, module, readiness domain, dependency state, blocker state, confidence state, source freshness, and review requirement.',
    'Dependency board for cross-module readiness metadata with saved views, owner placeholders, SLA placeholders, and blocked-action indicators.',
    'Detail drawer with source evidence, dependency basis, future reviewer action, audit placeholder, and disabled commands.',
    'Bulk action toolbar rendered disabled until RBAC, ABAC, audit reason, validation, readiness scoring, and approval behavior are implemented.',
    'Escalation panel for human-review ownership, due-time metadata, and unresolved dependency notes only.'
  ])
});

const actionsByArchetype = Object.freeze({
  'analysis-viewer': Object.freeze([
    'filter graph metadata',
    'open source evidence',
    'inspect readiness domain',
    'inspect confidence state',
    'request graph review',
    'export permitted metadata'
  ]),
  'focused-panel': Object.freeze([
    'inspect score basis',
    'inspect source link',
    'request evidence',
    'request NP decision',
    'open disabled readiness lock',
    'save audit note'
  ]),
  'operational-screen': Object.freeze([
    'claim dependency review',
    'assign owner',
    'request evidence',
    'escalate unresolved dependency',
    'mark dependency reviewed',
    'save audit note'
  ])
});

const readinessGraphStateBehavior = Object.freeze({
  loading: 'Render skeletons for source-trace metadata only; do not show patient payloads, source payload values, clinical text, financial text, AI output, or runtime logs.',
  empty: 'Explain that no source-backed Readiness Graph runtime metadata is available; keep all runtime actions disabled.',
  ready: 'Show static source metadata, source references, disabled controls, and explicit non-runtime boundary messaging.',
  'needs-review': 'Display required reviewer role, source artifact, reason, due time, unresolved dependency, and blocked runtime actions.',
  'human-review-required': 'Show future review placeholders and disabled approval controls without scoring readiness, locking readiness, routing work, or persisting audit.',
  'graph-unavailable': 'Show VisitGraph source metadata is unavailable without fetching, creating, mutating, or persisting graph state.',
  'source-link-missing': 'Show missing source-link field paths and source artifact references only; do not infer evidence or add source links.',
  'confidence-unknown': 'Show confidence-score metadata is unavailable without calculating confidence or changing readiness status.',
  'blocking-issue-unresolved': 'Show blocking-issue metadata without resolving blockers, creating tasks, routing work, or changing readiness state.',
  'readiness-lock-disabled': 'Show readiness lock is unavailable and block lock, unlock, emit event, route workflow, writeback, or audit side effects.',
  'dependency-unresolved': 'Show cross-module dependency metadata without deciding dependency completion or triggering downstream modules.',
  'permission-denied': 'Show a non-PHI denial message, missing permission category, and no visit payload, source payload, or runtime data.',
  error: 'Show recoverable error details and support guidance without revealing payload values, PHI, clinical text, financial text, coordinates, authorization numbers, or AI output.'
});

const readinessGraphGuardrails = Object.freeze([
  'Do not create, update, score, dissect, lock, unlock, persist, route, or publish VisitGraph, ReadinessScore, ReadinessDomain, BlockingIssue, SourceLink, ConfidenceScore, or DecisionNeeded objects from this shell.',
  'Do not compute readiness scores, confidence scores, stop logic, warning logic, dependency completion, clinical readiness, billing readiness, quality readiness, infection-control readiness, room readiness, or care-management readiness from this shell.',
  'Do not call M03 OpenAPI endpoints, databases, audit services, workflow engines, event buses, EHR/PM systems, payer systems, RTLS systems, quality engines, infection-control systems, model gateways, or external integrations from this shell.',
  'Do not infer whether a visit is clinically ready, billable, medically necessary, infection-control ready, room-ready, quality-complete, care-management ready, locked, safe, compliant, or approved.',
  'Do not display patient identifiers, clinical text, financial text, authorization numbers, source payload values, confidence payload values, readiness calculation details, AI output, or patient communications.',
  'Do not enable autonomous diagnosis, coding, medical necessity, charges, claims, orders, care denial, infection-control release, patient messaging, payer decisions, EHR/PM writeback, RTLS actions, AI behavior, or governed-tool side effects.',
  'Future Readiness Graph runtime work must define graph mutation rules, score formulas, domain weighting, confidence calculations, source-link requirements, stop/warning semantics, readiness-lock approval, audit payload policy, RBAC/ABAC enforcement, and tests before implementation.'
]);

const viewModelFields = Object.freeze([
  'screenContext',
  'sourceTrace',
  'readinessFilters',
  'readinessRows',
  'selectedGraphObject',
  'disabledActionContext',
  'reviewContext',
  'safetyBoundary'
]);

const dataRequirements = Object.freeze([
  'Readiness Graph shell metadata is limited to VisitGraph, ReadinessScore, ReadinessDomain, BlockingIssue, SourceLink, ConfidenceScore, and DecisionNeeded source entities.',
  'Future graph behavior must show tenant, visit, module, domain, source, owner, due time, confidence, dependency, human-review, RBAC/ABAC, and audit context only when source-backed.',
  'Future readiness scoring must define visit-type weighting, domain/subdomain dissection, source-link requirements, confidence semantics, stop/warning logic, and tests before any calculation exists.',
  'Future readiness locking must define required human approvals, unresolved-blocker behavior, audit payload policy, event policy, rollback rules, writeback limits, and failure handling before any runtime action exists.',
  'This shell does not call APIs, create graphs, calculate scores, create blockers, add source links, calculate confidence, lock readiness, persist audit records, emit events, route workflows, or write back.'
]);

const readinessGraphScreens = screens
  .filter((screen) => readinessGraphScreenIds.includes(screen.screenId))
  .sort((left, right) => readinessGraphScreenIds.indexOf(left.screenId) - readinessGraphScreenIds.indexOf(right.screenId));

const m03RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M03').map((route) => [route.screenId, route]));
const m03Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M03'));
const m03Events = Object.freeze(events.filter((event) => event.moduleId === 'M03'));
const m03Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M03' || /^aura\.m03_/u.test(table.name))
);
const m03RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M03'));
const m03Tests = Object.freeze(getTestsForModule('M03'));
const m03BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M03'));
const m03SyntheticScenarios = Object.freeze(getScenariosForModule('M03').map((scenario) => scenario.scenarioId));

function shellStatesFor() {
  return Object.freeze(
    readinessGraphStateKeys.map((stateKey) =>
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
    moduleId: 'M03',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m03Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m03Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m03Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m03RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m03Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m03BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M03',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M03',
      'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M03',
      'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M03',
      'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M03',
      'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m03RoutesByScreen.get(screen.screenId);
  const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);

  return Object.freeze({
    moduleId: 'M03',
    moduleName: getModule('M03')?.name,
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
      sourceStatus: 'source-specified-static-readiness-graph-shell',
      productBehaviorImplemented: false,
      sourceArtifacts: sourceTraceFor(screen, route).sourceArtifacts,
      requiredLayoutZones: layoutZonesByArchetype[screen.archetype] ?? Object.freeze([]),
      viewModelFields,
      dataRequirements,
      stateBehavior: readinessGraphStateBehavior,
      guardrails: readinessGraphGuardrails,
      primaryActions,
      uiTestCases: Object.freeze([
        `Render ${route?.route} for a static source-trace shell and verify required layout zones and components appear.`,
        `Render ${route?.route} for permission-denied, source-link-missing, readiness-lock-disabled, and dependency-unresolved states and verify no PHI, payload values, clinical text, financial text, or runtime values appear.`,
        'Simulate graph-unavailable, confidence-unknown, blocking-issue-unresolved, and human-review-required states as metadata and verify score calculation, blocker mutation, source-link mutation, readiness locking, audit persistence, event emission, workflow routing, and writeback remain disabled.'
      ])
    }),
    acceptanceCriteria: Object.freeze([...(screen.acceptanceCriteria ?? [])]),
    actionSurface: Object.freeze({
      primaryActions,
      allActionsDisabled: true,
      noMutationHandlers: true,
      noGraphMutationHandlers: true,
      noReadinessScoringHandlers: true,
      noBlockingIssueHandlers: true,
      noSourceLinkHandlers: true,
      noConfidenceCalculationHandlers: true,
      noReadinessLockHandlers: true,
      noWorkflowRoutingHandlers: true,
      noAuditPersistenceHandlers: true,
      highRiskActionsRequireFutureHumanApproval: true,
      noRuntimeTelemetryEmission: true
    }),
    dataPolicy: Object.freeze({
      displaysSyntheticFixtureOnly: true,
      displaysPhi: false,
      displaysSecrets: false,
      displaysPayloadValues: false,
      displaysClinicalText: false,
      displaysFinancialText: false,
      displaysReadinessCalculationValues: false,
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
    syntheticScenarioIds: m03SyntheticScenarios,
    staticBoundary: readinessGraphStaticBoundary,
    safety: readinessGraphShellSafety
  });
}

export const readinessGraphScreenShells = Object.freeze(readinessGraphScreens.map(toShell));
export const readinessGraphShellsByScreenId = Object.freeze(
  Object.fromEntries(readinessGraphScreenShells.map((shell) => [shell.screenId, shell]))
);
export const readinessGraphShellsByRoute = Object.freeze(
  Object.fromEntries(readinessGraphScreenShells.map((shell) => [shell.route, shell]))
);

export const readinessGraphRuntimeRoutes = Object.freeze(
  readinessGraphScreenShells.map((shell) =>
    Object.freeze({
      moduleId: shell.moduleId,
      screenId: shell.screenId,
      screenName: shell.screenName,
      route: shell.route,
      screenSlug: shell.route.split('/').at(-1),
      productBehaviorImplemented: false,
      actionsEnabled: false,
      callsApi: false,
      createsVisitGraphs: false,
      mutatesVisitGraphs: false,
      calculatesReadinessScores: false,
      createsBlockingIssues: false,
      addsSourceLinks: false,
      calculatesConfidenceScores: false,
      createsDecisionNeededRecords: false,
      locksReadiness: false,
      persistsAuditLog: false,
      emitsEvents: false,
      performsDatabaseAccess: false,
      performsWorkflowRouting: false,
      performsWriteback: false,
      callsExternalIntegrations: false,
      sendsPatientCommunications: false
    })
  )
);

export const readinessGraphRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(readinessGraphRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const readinessGraphShellCatalog = Object.freeze({
  module: getModule('M03'),
  screens: readinessGraphScreenShells,
  routes: Object.freeze(readinessGraphScreenShells.map((shell) => shell.route)),
  operations: m03Operations,
  events: m03Events,
  databaseObjects: m03Tables,
  rbacGrants: m03RbacGrants,
  tests: m03Tests,
  backlogItems: m03BacklogItems,
  syntheticScenarioIds: m03SyntheticScenarios,
  staticBoundary: readinessGraphStaticBoundary,
  safety: readinessGraphShellSafety
});

export function getReadinessGraphScreenShell(screenId) {
  return readinessGraphShellsByScreenId[screenId];
}

export function getReadinessGraphRouteShell(routePath) {
  return readinessGraphShellsByRoute[routePath];
}

export function getReadinessGraphRouteShellBySlug(screenSlug) {
  const runtimeRoute = readinessGraphRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getReadinessGraphRouteShell(runtimeRoute.route);
}

export function getReadinessGraphShellsForState(stateKey) {
  if (!readinessGraphStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(readinessGraphScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderReadinessGraphShell(screenId, options = {}) {
  const shell = getReadinessGraphScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!readinessGraphStateKeys.includes(stateKey)) return undefined;

  const routeItems = readinessGraphScreenShells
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
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M03" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M03 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M03 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    '<p>Static Readiness Graph shell. Product behavior is not implemented.</p>',
    '<p>All actions are disabled until source-backed graph mutation rules, score formulas, source-link requirements, confidence semantics, readiness-lock approval, RBAC/ABAC enforcement, audit persistence, event policy, and runtime tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validateReadinessGraphShellCatalog() {
  const missingScreens = readinessGraphScreenIds.filter((screenId) => !readinessGraphShellsByScreenId[screenId]);
  const missingRoutes = readinessGraphScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = readinessGraphScreenShells
    .filter((shell) => !readinessGraphStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = readinessGraphScreenShells
    .filter((shell) => !shell.actionSurface.allActionsDisabled)
    .map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      readinessGraphShellSafety.productBehaviorImplemented === false &&
      readinessGraphShellSafety.runtimeShellImplemented === true &&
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

export default readinessGraphShellCatalog;
