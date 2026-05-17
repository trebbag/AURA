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

export const careOpsShellSafety = Object.freeze({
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
  detectsCareManagementEligibility: false,
  determinesClinicalAppropriateness: false,
  determinesPayerCoverage: false,
  activatesCarePrograms: false,
  capturesConsent: false,
  createsCarePlans: false,
  approvesCarePlans: false,
  tracksMonthlyActivity: false,
  tracksTimeThresholds: false,
  calculatesBillingReadiness: false,
  detectsDuplicateBillingRisk: false,
  opensMonthlyServicePeriods: false,
  startsTcmWorkflow: false,
  assignsRpmDevices: false,
  routesCareManagementTasks: false,
  performsCareManagementEnrollment: false,
  performsPatientOutreach: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false
});

export const careOpsStateKeys = Object.freeze([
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

export const careOpsScreenIds = Object.freeze(['M15-S01', 'M15-S02', 'M15-S03', 'M15-S04', 'M15-S05']);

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
    'Workflow context header with current phase, owner, deadline, required evidence, blocker state, and source freshness.',
    'Milestone timeline for source-specified workflow checkpoints, pending review states, and duplicate-risk review points.',
    'Task board or checklist for source evidence, role owner, due time, and required approvals.',
    'Detail drawer with source links, comments, audit history, permitted actions, and validation results.',
    'Approval and duplicate-risk panel that keeps service activation, patient communication, billing readiness, and writeback disabled.'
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
    'prepare consent',
    'request NP review',
    'flag duplicate-billing review'
  ]),
  authoring: Object.freeze([
    'create draft',
    'save draft',
    'validate configuration',
    'simulate impact',
    'request approval',
    'publish approved version',
    'view diff',
    'prepare consent',
    'request NP review',
    'flag duplicate-billing review'
  ]),
  'focused-panel': Object.freeze([
    'review context',
    'edit permitted field',
    'approve',
    'reject',
    'defer',
    'send for review',
    'save audit note',
    'prepare consent',
    'request NP review',
    'flag duplicate-billing review'
  ]),
  'operational-screen': Object.freeze([
    'review transition context',
    'verify discharge record needed',
    'prepare contact task',
    'prepare medication reconciliation task',
    'request face-to-face scheduling review',
    'flag duplicate TCM risk',
    'request NP review',
    'save audit note'
  ]),
  'analysis-viewer': Object.freeze([
    'filter view',
    'open source evidence',
    'compare sources',
    'pin finding',
    'create task from finding',
    'export permitted evidence',
    'prepare consent',
    'request NP review',
    'flag duplicate-billing review'
  ])
});

const careOpsStateBehavior = Object.freeze({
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

const careOpsGuardrails = Object.freeze([
  'Do not allow mutation when required permission or ABAC context is missing.',
  'Require reason code for future save/send/approve actions affecting clinical, billing, care-management service activation, consent, privacy, patient communication, EHR writeback, payer workflow, duplicate-billing review, or AI-generated content.',
  'Show freshness, source system, and stale/conflict indicators for future FHIR CarePlan/Goal/Task/CommunicationRequest, EHR notes, patient engagement, RPM platform, billing/PM, ADT, payer coverage, and consent data.',
  'Keep care-management eligibility, enrollment activation, consent capture, care-plan approval, monthly time/activity tracking, billing readiness, duplicate-risk decisions, TCM workflow, RPM device assignment, patient communication, task routing, and writeback controls disabled until required evidence, owner, due time, approval state, and policy state are complete.',
  'Do not detect care-management eligibility, determine clinical appropriateness, determine payer coverage, activate care programs, enroll patients, capture consent, approve care plans, open monthly service periods, start TCM workflows, assign RPM devices, route care-management tasks, track time/activity, calculate billing readiness, or decide duplicate-billing risk from this shell.',
  'Do not let staff or AI decide final billing, final coding, clinical appropriateness, patient need, payer coverage, medical necessity, care-plan approval, service activation, or duplicate-billing clearance from this shell.',
  'Future TCM behavior must keep ADT discharge, interactive contact, records retrieval, medication reconciliation, face-to-face timing, documentation guardrails, and duplicate reporting as source-backed, auditable, review-bound states.',
  'Future CCM/APCM/PCM/RPM/BHI/CoCM/CHI/PIN behavior must keep consent, care plan, monthly activity/time tracking, supervision requirements, patient preference, staff capacity, escalation, and billing-support guardrails separated from final billing or clinical decisions.',
  'Do not send patient messages, consent language, patient-facing device instructions, outreach, or financial communications from this shell.',
  'AI-drafted outputs are source-linked draft support only and must not enroll a patient, activate a service, approve a care plan, clear duplicate billing, calculate billing readiness, send messages, or finalize clinical or revenue decisions.'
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
  'CareOps shell metadata is limited to CareProgramCandidate, CareProgramEnrollment, ConsentRecord, CarePlan, CareManagementActivity, MonthlyServicePeriod, and DuplicateBillingRisk source entities.',
  'Future CareOps behavior must show eligibility evidence, consent status, initiating visit status, care-plan state, payer coverage caveats, time/activity status, supervision requirements, duplicate-billing restrictions, staff capacity, patient preference, source evidence, owner, freshness, and audit context only when source-backed.',
  'Future TCM behavior must show discharge date, contact attempts, successful contact, face-to-face deadline, medication reconciliation, records retrieval, documentation guardrails, and duplicate reporting risk only when source-backed.',
  'Future RPM/RTM behavior must show device suitability, coverage, consent, transmission state, alert thresholds, escalation plan, monthly communication status, and billing-support guardrails only when source-backed.',
  'This shell does not detect eligibility, determine need or coverage, activate enrollment, capture consent, create or approve care plans, open monthly service periods, track time/activity, calculate billing readiness, detect duplicate billing risk, start TCM workflows, assign RPM devices, route care-management tasks, publish events, send patient messages, run AI, or write back to EHR/PM systems.'
]);

const careOpsScreens = screens
  .filter((screen) => careOpsScreenIds.includes(screen.screenId))
  .sort((left, right) => careOpsScreenIds.indexOf(left.screenId) - careOpsScreenIds.indexOf(right.screenId));

const m15RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M15').map((route) => [route.screenId, route]));
const m15Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M15'));
const m15Events = Object.freeze(events.filter((event) => event.moduleId === 'M15'));
const m15Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M15' || /^aura\.m15_/u.test(table.name))
);
const m15RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M15'));
const m15Tests = Object.freeze(getTestsForModule('M15'));
const m15BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M15'));
const m15SyntheticScenarios = Object.freeze(getScenariosForModule('M15').map((scenario) => scenario.scenarioId));

function shellStatesFor() {
  return Object.freeze(
    careOpsStateKeys.map((stateKey) =>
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
    moduleId: 'M15',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m15Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m15Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m15Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m15RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m15Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m15BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M15',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#M15',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m15RoutesByScreen.get(screen.screenId);
  const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);

  return Object.freeze({
    moduleId: 'M15',
    moduleName: getModule('M15')?.name,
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
      stateBehavior: careOpsStateBehavior,
      guardrails: careOpsGuardrails,
      primaryActions,
      uiTestCases: Object.freeze([
        `Render ${route?.route} for an authorized static shell and verify all required layout zones and components appear.`,
        `Render ${route?.route} for an unauthorized static shell and verify permission-denied state contains no PHI.`,
        'Simulate stale FHIR CarePlan/Goal/Task/CommunicationRequest, EHR notes, patient engagement, RPM, billing/PM, ADT, payer coverage, or consent state as static shell metadata and verify high-risk actions remain disabled.'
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
    syntheticScenarioIds: m15SyntheticScenarios,
    safety: careOpsShellSafety
  });
}

export const careOpsScreenShells = Object.freeze(careOpsScreens.map(toShell));
export const careOpsShellsByScreenId = Object.freeze(
  Object.fromEntries(careOpsScreenShells.map((shell) => [shell.screenId, shell]))
);
export const careOpsShellsByRoute = Object.freeze(
  Object.fromEntries(careOpsScreenShells.map((shell) => [shell.route, shell]))
);

export const careOpsRuntimeRoutes = Object.freeze(
  careOpsScreenShells.map((shell) =>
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
      detectsCareManagementEligibility: false,
      determinesClinicalAppropriateness: false,
      determinesPayerCoverage: false,
      activatesCarePrograms: false,
      capturesConsent: false,
      createsCarePlans: false,
      approvesCarePlans: false,
      tracksMonthlyActivity: false,
      tracksTimeThresholds: false,
      calculatesBillingReadiness: false,
      detectsDuplicateBillingRisk: false,
      opensMonthlyServicePeriods: false,
      startsTcmWorkflow: false,
      assignsRpmDevices: false,
      routesCareManagementTasks: false,
      performsCareManagementEnrollment: false,
      performsPatientOutreach: false
    })
  )
);

export const careOpsRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(careOpsRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const careOpsShellCatalog = Object.freeze({
  module: getModule('M15'),
  screens: careOpsScreenShells,
  routes: Object.freeze(careOpsScreenShells.map((shell) => shell.route)),
  operations: m15Operations,
  events: m15Events,
  databaseObjects: m15Tables,
  rbacGrants: m15RbacGrants,
  tests: m15Tests,
  syntheticScenarioIds: m15SyntheticScenarios,
  safety: careOpsShellSafety
});

export function getCareOpsScreenShell(screenId) {
  return careOpsShellsByScreenId[screenId];
}

export function getCareOpsRouteShell(routePath) {
  return careOpsShellsByRoute[routePath];
}

export function getCareOpsRouteShellBySlug(screenSlug) {
  const runtimeRoute = careOpsRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getCareOpsRouteShell(runtimeRoute.route);
}

export function getCareOpsShellsForState(stateKey) {
  if (!careOpsStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(careOpsScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderCareOpsShell(screenId, options = {}) {
  const shell = getCareOpsScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!careOpsStateKeys.includes(stateKey)) return undefined;

  const stateLabel = stateKey.replaceAll('-', ' ');
  const routeItems = careOpsScreenShells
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
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M15" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M15 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M15 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    `<p>${escapeHtml(stateLabel)} shell state. Product behavior is not implemented.</p>`,
    '<p>All actions are disabled until source-backed implementation, RBAC enforcement, audit logging, and care-management safety tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validateCareOpsShellCatalog() {
  const missingScreens = careOpsScreenIds.filter((screenId) => !careOpsShellsByScreenId[screenId]);
  const missingRoutes = careOpsScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = careOpsScreenShells
    .filter((shell) => !careOpsStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = careOpsScreenShells.filter((shell) => !shell.actionSurface.allActionsDisabled).map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      careOpsShellSafety.productBehaviorImplemented === false &&
      careOpsShellSafety.runtimeShellImplemented === true &&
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

export default careOpsShellCatalog;
