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

export const workShellSafety = Object.freeze({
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
  createsTasks: false,
  updatesTasks: false,
  assignsTasks: false,
  escalatesTasks: false,
  completesTasks: false,
  createsWorkflowDefinitions: false,
  updatesWorkflowDefinitions: false,
  startsWorkflowRuns: false,
  advancesWorkflowRuns: false,
  createsQueues: false,
  mutatesQueues: false,
  createsSlaPolicies: false,
  evaluatesSlaPolicies: false,
  createsEscalationRules: false,
  evaluatesEscalationRules: false,
  emitsEvents: false,
  consumesEvents: false,
  publishesEvents: false,
  subscribesToEvents: false,
  routesEvents: false,
  dispatchesEvents: false,
  persistsEventEnvelopes: false,
  createsDeadLetters: false,
  replaysEvents: false,
  performsDatabaseAccess: false,
  persistsAuditLog: false,
  createsAuditProjection: false,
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

export const workStaticBoundary = Object.freeze({
  moduleId: 'M04',
  sourceStatus: 'source-specified-static-work-shell',
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  taskMutationEnabled: false,
  workflowExecutionEnabled: false,
  workflowRoutingEnabled: false,
  eventRuntimeEnabled: false,
  eventEmissionEnabled: false,
  eventConsumptionEnabled: false,
  queueMutationEnabled: false,
  slaEvaluationEnabled: false,
  escalationEvaluationEnabled: false,
  auditPersistenceEnabled: false,
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M04',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M04',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M04',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M04',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M04',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M04',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M04',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
    'docs/spec-gaps/SPEC_GAP-0041-event-runtime-side-effect-policy.md',
    'docs/generated/build-ledger.md'
  ])
});

export const workStateKeys = Object.freeze([
  'loading',
  'empty',
  'ready',
  'needs-review',
  'human-review-required',
  'queue-unavailable',
  'task-source-missing',
  'workflow-run-unavailable',
  'sla-policy-unavailable',
  'escalation-chain-unavailable',
  'event-runtime-disabled',
  'permission-denied',
  'error'
]);

export const workScreenIds = Object.freeze(['M04-S01', 'M04-S02', 'M04-S03', 'M04-S04', 'M04-S05']);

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
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
  ]),
  'analysis-viewer': Object.freeze([
    'AppShell',
    'ContextHeader',
    'FilterBar',
    'SavedViewSelector',
    'Heatmap',
    'Timeline',
    'DetailDrawer',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
  ]),
  'operational-screen': Object.freeze([
    'AppShell',
    'ContextHeader',
    'FilterBar',
    'SavedViewSelector',
    'Timeline',
    'DetailDrawer',
    'ActionPanel',
    'AuditTrail',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
  ])
});

const layoutZonesByArchetype = Object.freeze({
  'work-queue': Object.freeze([
    'Context header with tenant, site, role, module, source freshness, disabled-runtime status, and M04 traceability.',
    'Read-only work queue board for WorkflowDefinition, WorkflowRun, Task, Queue, SlaPolicy, EscalationRule, TaskAssignment, and TaskOutcome metadata.',
    'Static filters for role, queue, owner, source artifact, SLA status, escalation state, workflow state, review state, and disabled event runtime state.',
    'Detail drawer with source provenance, related backlog IDs, related test refs, future approval requirements, and unresolved behavior placeholders.',
    'Assign, escalate, complete, approve, validate, route workflow, emit event, save audit note, and writeback controls rendered disabled.'
  ]),
  'analysis-viewer': Object.freeze([
    'Context header with tenant, site, module, source freshness, disabled-runtime status, SLA or escalation focus, and M04 traceability.',
    'Read-only analysis surface for task SLA, escalation chain, workflow, queue, and event metadata without operational decisioning.',
    'Static selectors for queue, role, source artifact, workflow definition, SLA policy, escalation rule, review state, and disabled event runtime state.',
    'Evidence drawer with source artifact, future reviewer role, related backlog IDs, related test refs, and unresolved runtime prerequisites.',
    'Analyze, assign, escalate, complete, approve, validate, emit event, route workflow, persist audit, and writeback controls rendered disabled.'
  ]),
  'operational-screen': Object.freeze([
    'Context header with workflow run, task, queue, SLA, escalation, source freshness, disabled-runtime status, and M04 traceability.',
    'Read-only operational inspector for workflow run steps, task assignments, task outcomes, SLA metadata, escalation metadata, and event references.',
    'Timeline or trace panel showing static source metadata only; no workflow engine, Temporal worker, event bus, or queue service is called.',
    'Detail drawer with source evidence, future reviewer requirements, unresolved event-runtime prerequisites, and disabled side-effect classes.',
    'Start, advance, retry, replay, route, dispatch, assign, escalate, complete, approve, persist audit, and writeback controls rendered disabled.'
  ])
});

const actionsByArchetype = Object.freeze({
  'work-queue': Object.freeze([
    'filter queue metadata',
    'inspect task source',
    'inspect SLA policy',
    'inspect escalation rule',
    'request human review',
    'save disabled audit note'
  ]),
  'analysis-viewer': Object.freeze([
    'filter analysis metadata',
    'inspect source evidence',
    'inspect workflow definition',
    'inspect escalation chain',
    'request policy review',
    'export permitted metadata'
  ]),
  'operational-screen': Object.freeze([
    'inspect workflow run',
    'inspect task assignment',
    'inspect task outcome',
    'inspect event reference',
    'request workflow review',
    'save disabled audit note'
  ])
});

const workStateBehavior = Object.freeze({
  loading: 'Render skeletons for source-trace metadata only; do not show patient payloads, task payload values, clinical text, financial text, AI output, RTLS coordinates, or runtime logs.',
  empty: 'Explain that no source-backed M04 Work runtime metadata is available; keep all workflow, queue, task, SLA, escalation, event, audit, and writeback actions disabled.',
  ready: 'Show static source metadata, source references, disabled controls, and explicit non-runtime boundary messaging.',
  'needs-review': 'Display required reviewer role, source artifact, reason, due time, unresolved runtime prerequisite, and blocked side-effect classes.',
  'human-review-required': 'Show future review placeholders and disabled approval controls without routing work, advancing workflows, emitting events, or persisting audit.',
  'queue-unavailable': 'Show Queue source metadata is unavailable without fetching, creating, mutating, prioritizing, or persisting queue state.',
  'task-source-missing': 'Show missing task source field paths and source artifact references only; do not infer task content, owner, status, priority, due time, or outcome.',
  'workflow-run-unavailable': 'Show WorkflowRun metadata is unavailable without starting, advancing, retrying, cancelling, or persisting workflow state.',
  'sla-policy-unavailable': 'Show SlaPolicy metadata is unavailable without evaluating SLA status, breach state, timers, or operational priority.',
  'escalation-chain-unavailable': 'Show EscalationRule metadata is unavailable without selecting escalation recipients, escalating a task, or notifying staff.',
  'event-runtime-disabled': 'Show SPEC_GAP-0041 metadata-only event runtime planning; do not emit, consume, route, dispatch, persist, dead-letter, replay, audit, or advance workflows from events.',
  'permission-denied': 'Show a non-PHI denial message, missing permission category, and no task payload, source payload, patient payload, or runtime data.',
  error: 'Show recoverable error details and support guidance without revealing payload values, PHI, clinical text, financial text, coordinates, authorization numbers, secrets, or AI output.'
});

const workGuardrails = Object.freeze([
  'Do not create, update, assign, escalate, complete, prioritize, persist, route, or publish WorkflowDefinition, WorkflowRun, Task, Queue, SlaPolicy, EscalationRule, TaskAssignment, or TaskOutcome objects from this shell.',
  'Do not start, advance, retry, cancel, route, dispatch, replay, or otherwise execute workflow runs, Temporal workers, task orchestration, event fabric, queue services, SLA timers, or escalation policies from this shell.',
  'Do not emit, consume, publish, subscribe to, route, dispatch, persist, dead-letter, replay, audit-project, or advance workflows from workflow.started, task.created, task.assigned, task.escalated, task.completed, or sla.breached events.',
  'Do not call M04 OpenAPI endpoints, databases, audit services, workflow engines, event buses, EHR/PM systems, payer systems, RTLS systems, notification systems, model gateways, or external integrations from this shell.',
  'Do not infer task ownership, task priority, SLA breach, workflow completion, escalation recipient, clinical readiness, billing readiness, infection-control readiness, or approval status.',
  'Do not display patient identifiers, task payload values, clinical text, financial text, authorization numbers, source payload values, AI output, RTLS coordinates, patient communications, or secrets.',
  'Future Work runtime behavior must define task validation, RBAC/ABAC enforcement, audit payload policy, queue ownership, workflow execution semantics, event side-effect classes, idempotency, retry, dead-letter, replay, escalation, notification, writeback, and safety tests before implementation.'
]);

const viewModelFields = Object.freeze([
  'screenContext',
  'sourceTrace',
  'workFilters',
  'workRows',
  'selectedWorkObject',
  'disabledActionContext',
  'reviewContext',
  'eventRuntimeBoundary',
  'safetyBoundary'
]);

const dataRequirements = Object.freeze([
  'Work shell metadata is limited to WorkflowDefinition, WorkflowRun, Task, Queue, SlaPolicy, EscalationRule, TaskAssignment, and TaskOutcome source entities.',
  'Future work behavior must show tenant, role, site, queue, owner, source, SLA, escalation, workflow, event, human-review, RBAC/ABAC, and audit context only when source-backed.',
  'Future event-driven workflow behavior must honor SPEC_GAP-0041 until storage, audit, dead-letter, replay, idempotency, and safety rules are written and approved.',
  'Future task and workflow behavior must define validation, ownership, due-time, status transition, escalation, approval, audit, rollback, and failure-handling rules before any runtime action exists.',
  'This shell does not call APIs, create tasks, assign tasks, escalate tasks, complete tasks, start workflows, advance workflows, evaluate SLAs, route events, persist audit records, replay events, or write back.'
]);

const workScreens = screens
  .filter((screen) => workScreenIds.includes(screen.screenId))
  .sort((left, right) => workScreenIds.indexOf(left.screenId) - workScreenIds.indexOf(right.screenId));

const m04RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M04').map((route) => [route.screenId, route]));
const m04Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M04'));
const m04Events = Object.freeze(events.filter((event) => event.moduleId === 'M04'));
const m04Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M04' || /^aura\.m04_/u.test(table.name))
);
const m04RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M04'));
const m04Tests = Object.freeze(getTestsForModule('M04'));
const m04BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M04'));
const m04SyntheticScenarios = Object.freeze(getScenariosForModule('M04').map((scenario) => scenario.scenarioId));

function shellStatesFor() {
  return Object.freeze(
    workStateKeys.map((stateKey) =>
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
    moduleId: 'M04',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m04Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m04Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m04Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m04RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m04Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m04BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M04',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M04',
      'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M04',
      'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M04',
      'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M04',
      'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json',
      'docs/spec-gaps/SPEC_GAP-0041-event-runtime-side-effect-policy.md'
    ])
  });
}

function toShell(screen) {
  const route = m04RoutesByScreen.get(screen.screenId);
  const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);

  return Object.freeze({
    moduleId: 'M04',
    moduleName: getModule('M04')?.name,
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
      sourceStatus: 'source-specified-static-work-shell',
      productBehaviorImplemented: false,
      sourceArtifacts: sourceTraceFor(screen, route).sourceArtifacts,
      requiredLayoutZones: layoutZonesByArchetype[screen.archetype] ?? Object.freeze([]),
      viewModelFields,
      dataRequirements,
      stateBehavior: workStateBehavior,
      guardrails: workGuardrails,
      primaryActions,
      uiTestCases: Object.freeze([
        `Render ${route?.route} for a static source-trace shell and verify required layout zones and components appear.`,
        `Render ${route?.route} for permission-denied, event-runtime-disabled, task-source-missing, workflow-run-unavailable, and escalation-chain-unavailable states and verify no PHI, payload values, clinical text, financial text, runtime values, coordinates, secrets, or AI output appear.`,
        'Simulate queue-unavailable, SLA-policy-unavailable, human-review-required, and needs-review states as metadata and verify task mutation, workflow execution, event runtime, audit persistence, external integration, notification, and writeback remain disabled.'
      ])
    }),
    acceptanceCriteria: Object.freeze([...(screen.acceptanceCriteria ?? [])]),
    actionSurface: Object.freeze({
      primaryActions,
      allActionsDisabled: true,
      noMutationHandlers: true,
      noTaskMutationHandlers: true,
      noWorkflowExecutionHandlers: true,
      noWorkflowRoutingHandlers: true,
      noQueueMutationHandlers: true,
      noSlaEvaluationHandlers: true,
      noEscalationHandlers: true,
      noEventEmissionHandlers: true,
      noEventConsumptionHandlers: true,
      noEventRoutingHandlers: true,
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
      displaysAiOutput: false,
      displaysRtlsCoordinates: false,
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
    syntheticScenarioIds: m04SyntheticScenarios,
    staticBoundary: workStaticBoundary,
    safety: workShellSafety
  });
}

export const workScreenShells = Object.freeze(workScreens.map(toShell));
export const workShellsByScreenId = Object.freeze(Object.fromEntries(workScreenShells.map((shell) => [shell.screenId, shell])));
export const workShellsByRoute = Object.freeze(Object.fromEntries(workScreenShells.map((shell) => [shell.route, shell])));

export const workRuntimeRoutes = Object.freeze(
  workScreenShells.map((shell) =>
    Object.freeze({
      moduleId: shell.moduleId,
      screenId: shell.screenId,
      screenName: shell.screenName,
      route: shell.route,
      screenSlug: shell.route.split('/').at(-1),
      productBehaviorImplemented: false,
      actionsEnabled: false,
      callsApi: false,
      createsTasks: false,
      updatesTasks: false,
      assignsTasks: false,
      escalatesTasks: false,
      completesTasks: false,
      startsWorkflowRuns: false,
      advancesWorkflowRuns: false,
      emitsEvents: false,
      consumesEvents: false,
      persistsEventEnvelopes: false,
      createsDeadLetters: false,
      replaysEvents: false,
      performsDatabaseAccess: false,
      persistsAuditLog: false,
      createsAuditProjection: false,
      performsWorkflowRouting: false,
      performsWriteback: false,
      callsExternalIntegrations: false,
      sendsPatientCommunications: false
    })
  )
);

export const workRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(workRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const workShellCatalog = Object.freeze({
  module: getModule('M04'),
  screens: workScreenShells,
  routes: Object.freeze(workScreenShells.map((shell) => shell.route)),
  operations: m04Operations,
  events: m04Events,
  databaseObjects: m04Tables,
  rbacGrants: m04RbacGrants,
  tests: m04Tests,
  backlogItems: m04BacklogItems,
  syntheticScenarioIds: m04SyntheticScenarios,
  staticBoundary: workStaticBoundary,
  safety: workShellSafety
});

export function getWorkScreenShell(screenId) {
  return workShellsByScreenId[screenId];
}

export function getWorkRouteShell(routePath) {
  return workShellsByRoute[routePath];
}

export function getWorkRouteShellBySlug(screenSlug) {
  const runtimeRoute = workRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getWorkRouteShell(runtimeRoute.route);
}

export function getWorkShellsForState(stateKey) {
  if (!workStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(workScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderWorkShell(screenId, options = {}) {
  const shell = getWorkScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!workStateKeys.includes(stateKey)) return undefined;

  const routeItems = workScreenShells
    .map((routeShell) => `<a href="${escapeHtml(routeShell.route)}" data-screen-id="${escapeHtml(routeShell.screenId)}">${escapeHtml(routeShell.screenName)}</a>`)
    .join('');
  const stateItems = shell.states
    .map((state) => `<li data-state="${escapeHtml(state.stateKey)}">${escapeHtml(state.stateKey)}</li>`)
    .join('');
  const sourceItems = shell.sourceTrace.testRefs
    .slice(0, 4)
    .map((testRef) => `<li>${escapeHtml(testRef)}</li>`)
    .join('');

  return [
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M04" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M04 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M04 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    '<p>Static Work shell. Product behavior is not implemented.</p>',
    '<p>All actions are disabled until source-backed task validation, workflow execution, event side-effect classes, RBAC/ABAC enforcement, audit persistence, idempotency, retry, dead-letter, replay, escalation, notification, writeback, and runtime tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validateWorkShellCatalog() {
  const missingScreens = workScreenIds.filter((screenId) => !workShellsByScreenId[screenId]);
  const missingRoutes = workScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = workScreenShells
    .filter((shell) => !workStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = workScreenShells.filter((shell) => !shell.actionSurface.allActionsDisabled).map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      workShellSafety.productBehaviorImplemented === false &&
      workShellSafety.runtimeShellImplemented === true &&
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

export default workShellCatalog;
