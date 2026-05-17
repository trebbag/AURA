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

export const qualityGuardShellSafety = Object.freeze({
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
  performsMeasureEvaluation: false,
  classifiesCareGaps: false,
  createsQualityTasks: false,
  recordsExclusions: false,
  recordsDeclinations: false,
  closesCareGaps: false,
  publishesMeasureVersions: false,
  refreshesOutcomeMetrics: false,
  calculatesQualityScores: false,
  exportsRegistryReports: false,
  submitsQualityReports: false,
  sendsQualityOutreach: false,
  performsStandingOrderDetection: false,
  determinesClinicalAppropriateness: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false
});

export const qualityGuardStateKeys = Object.freeze([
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

export const qualityGuardScreenIds = Object.freeze(['M13-S01', 'M13-S02', 'M13-S03', 'M13-S04', 'M13-S05']);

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
    'classify gap',
    'record exclusion/declination',
    'send quality outreach task'
  ]),
  authoring: Object.freeze([
    'create draft',
    'save draft',
    'validate configuration',
    'simulate impact',
    'request approval',
    'publish approved version',
    'view diff',
    'classify gap',
    'record exclusion/declination',
    'send quality outreach task'
  ]),
  'focused-panel': Object.freeze([
    'review context',
    'edit permitted field',
    'approve',
    'reject',
    'defer',
    'send for review',
    'save audit note',
    'classify gap',
    'record exclusion/declination',
    'send quality outreach task'
  ]),
  'analysis-viewer': Object.freeze([
    'filter view',
    'open source evidence',
    'compare sources',
    'pin finding',
    'create task from finding',
    'export permitted evidence',
    'classify gap',
    'record exclusion/declination',
    'send quality outreach task'
  ])
});

const qualityGuardStateBehavior = Object.freeze({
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

const qualityGuardGuardrails = Object.freeze([
  'Do not allow mutation when required permission or ABAC context is missing.',
  'Require reason code for future save/send/approve actions affecting clinical, quality, privacy, patient communication, EHR writeback, payer workflow, reporting, or AI-generated content.',
  'Show freshness, source system, and stale/conflict indicators for future quality registry, payer gap feed, FHIR Measure/MeasureReport, EHR structured field, lab, claims, patient form, and immunization registry data.',
  'Keep critical quality, reporting, patient-facing, clinical, standing-order, exclusion, declination, outreach, and writeback controls disabled until required evidence, owner, due time, measure version, and human review state are complete.',
  'Do not evaluate HEDIS/STARS, MIPS/MVP, payer quality, internal outcomes, preventive, chronic-disease, immunization, screening, or patient-reported outcome measures from this shell.',
  'Do not classify, close, exclude, defer, or mark care gaps as complete from this shell.',
  'Do not publish measure versions, change patient-level work queues, generate reporting outputs, export registry reports, or submit quality reports from this shell.',
  'Do not determine clinical appropriateness, contraindication status, patient declination status, standing-order eligibility, denominator/numerator status, or reporting readiness from this shell.',
  'Optimize future behavior for higher quality and outcomes, not checkbox closure; patient preferences and clinical appropriateness must control.',
  'AI-drafted outputs are source-linked draft support only and must not determine clinical appropriateness, measure status, exclusions, closures, patient outreach, reporting readiness, or quality outcomes without rule and human review.'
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
  'QualityGuard shell metadata is limited to Measure, MeasureVersion, CareGap, GapClassification, QualityAction, ExclusionEvidence, and OutcomeMetric source entities.',
  'Future QualityGuard behavior must show measure logic, numerator/denominator status, evidence, exclusions, task owner, reporting readiness, source, performance year, payer contract, owner, effective date, and expiration only when source-backed.',
  'Future care-gap classification must distinguish due today, needs NP decision, needs outside record, already completed elsewhere, not due, contraindicated/excluded, patient declined, and outreach after visit.',
  'Future quality work must preserve staff-completed preparation separately from NP-required clinical decisions and attestations.',
  'This shell does not load/evaluate measures, classify gaps, create quality tasks, record exclusions or declinations, close care gaps, publish measure versions, calculate outcomes, export registry reports, submit quality reports, send outreach, publish events, or write back to EHR/PM systems.'
]);

const qualityGuardScreens = screens
  .filter((screen) => qualityGuardScreenIds.includes(screen.screenId))
  .sort((left, right) => qualityGuardScreenIds.indexOf(left.screenId) - qualityGuardScreenIds.indexOf(right.screenId));

const m13RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M13').map((route) => [route.screenId, route]));
const m13Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M13'));
const m13Events = Object.freeze(events.filter((event) => event.moduleId === 'M13'));
const m13Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M13' || /^aura\.m13_/u.test(table.name))
);
const m13RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M13'));
const m13Tests = Object.freeze(getTestsForModule('M13'));
const m13BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M13'));
const m13SyntheticScenarios = Object.freeze(getScenariosForModule('M13').map((scenario) => scenario.scenarioId));

function shellStatesFor() {
  return Object.freeze(
    qualityGuardStateKeys.map((stateKey) =>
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
    moduleId: 'M13',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m13Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m13Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m13Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m13RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m13Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m13BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M13',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#M13',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m13RoutesByScreen.get(screen.screenId);
  const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);

  return Object.freeze({
    moduleId: 'M13',
    moduleName: getModule('M13')?.name,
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
      stateBehavior: qualityGuardStateBehavior,
      guardrails: qualityGuardGuardrails,
      primaryActions,
      uiTestCases: Object.freeze([
        `Render ${route?.route} for an authorized static shell and verify all required layout zones and components appear.`,
        `Render ${route?.route} for an unauthorized static shell and verify permission-denied state contains no PHI.`,
        'Simulate stale quality registry or payer gap feed state as static shell metadata and verify high-risk actions remain disabled.'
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
    syntheticScenarioIds: m13SyntheticScenarios,
    safety: qualityGuardShellSafety
  });
}

export const qualityGuardScreenShells = Object.freeze(qualityGuardScreens.map(toShell));
export const qualityGuardShellsByScreenId = Object.freeze(
  Object.fromEntries(qualityGuardScreenShells.map((shell) => [shell.screenId, shell]))
);
export const qualityGuardShellsByRoute = Object.freeze(
  Object.fromEntries(qualityGuardScreenShells.map((shell) => [shell.route, shell]))
);

export const qualityGuardRuntimeRoutes = Object.freeze(
  qualityGuardScreenShells.map((shell) =>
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
      performsMeasureEvaluation: false,
      classifiesCareGaps: false,
      createsQualityTasks: false,
      recordsExclusions: false,
      recordsDeclinations: false,
      closesCareGaps: false,
      publishesMeasureVersions: false,
      refreshesOutcomeMetrics: false,
      calculatesQualityScores: false,
      exportsRegistryReports: false,
      submitsQualityReports: false,
      sendsQualityOutreach: false,
      performsStandingOrderDetection: false,
      determinesClinicalAppropriateness: false
    })
  )
);

export const qualityGuardRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(qualityGuardRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const qualityGuardShellCatalog = Object.freeze({
  module: getModule('M13'),
  screens: qualityGuardScreenShells,
  routes: Object.freeze(qualityGuardScreenShells.map((shell) => shell.route)),
  operations: m13Operations,
  events: m13Events,
  databaseObjects: m13Tables,
  rbacGrants: m13RbacGrants,
  tests: m13Tests,
  syntheticScenarioIds: m13SyntheticScenarios,
  safety: qualityGuardShellSafety
});

export function getQualityGuardScreenShell(screenId) {
  return qualityGuardShellsByScreenId[screenId];
}

export function getQualityGuardRouteShell(routePath) {
  return qualityGuardShellsByRoute[routePath];
}

export function getQualityGuardRouteShellBySlug(screenSlug) {
  const runtimeRoute = qualityGuardRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getQualityGuardRouteShell(runtimeRoute.route);
}

export function getQualityGuardShellsForState(stateKey) {
  if (!qualityGuardStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(qualityGuardScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderQualityGuardShell(screenId, options = {}) {
  const shell = getQualityGuardScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!qualityGuardStateKeys.includes(stateKey)) return undefined;

  const stateLabel = stateKey.replaceAll('-', ' ');
  const routeItems = qualityGuardScreenShells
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
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M13" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M13 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M13 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    `<p>${escapeHtml(stateLabel)} shell state. Product behavior is not implemented.</p>`,
    '<p>All actions are disabled until source-backed implementation, RBAC enforcement, audit logging, and quality-safety tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validateQualityGuardShellCatalog() {
  const missingScreens = qualityGuardScreenIds.filter((screenId) => !qualityGuardShellsByScreenId[screenId]);
  const missingRoutes = qualityGuardScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = qualityGuardScreenShells
    .filter((shell) => !qualityGuardStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = qualityGuardScreenShells.filter((shell) => !shell.actionSurface.allActionsDisabled).map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      qualityGuardShellSafety.productBehaviorImplemented === false &&
      qualityGuardShellSafety.runtimeShellImplemented === true &&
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

export default qualityGuardShellCatalog;
