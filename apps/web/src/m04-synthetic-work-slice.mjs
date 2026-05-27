import { frontDeskRuntimeRoutes } from './frontdesk-shells.mjs';
import { workRuntimeRoutes, workShellSafety } from './work-shells.mjs';
import { m07SyntheticPreVisitScenario, m07SyntheticPreVisitScreens } from './m07-synthetic-previsit-slice.mjs';
import { npCockpitRuntimeRoutes } from './np-cockpit-shells.mjs';
import { readinessGraphRuntimeRoutes } from './readiness-graph-shells.mjs';
import { roomingRuntimeRoutes } from './rooming-shells.mjs';

export const m04SyntheticWorkSafety = Object.freeze({
  syntheticDataOnly: true,
  browserVisibleProductSurface: true,
  productUiFinalized: true,
  routeToRouteContextImplemented: true,
  productBehaviorImplemented: false,
  persistsLocalSelection: false,
  registersRoutes: false,
  performsAuthorization: false,
  enforcesRbac: false,
  createsTasks: false,
  updatesTasks: false,
  assignsTasks: false,
  escalatesTasks: false,
  completesTasks: false,
  startsWorkflowRuns: false,
  advancesWorkflowRuns: false,
  evaluatesSlaPolicies: false,
  evaluatesEscalationRules: false,
  callsApi: false,
  performsDatabaseAccess: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  emitsEvents: false,
  consumesEvents: false,
  routesEvents: false,
  createsDeadLetters: false,
  replaysEvents: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false
});

export const m04SyntheticWorkScreens = Object.freeze(
  workRuntimeRoutes.map((route, index) =>
    Object.freeze({
      moduleId: 'M04',
      screenId: route.screenId,
      route: route.route,
      title: route.screenName,
      sequence: index + 1,
      productSurface: 'synthetic_work_orchestration_visibility',
      sourceStatus: 'source_backed_route_runtime_disabled'
    })
  )
);

export const m04OrderedProductFinalizationRoutes = Object.freeze([
  ...m07SyntheticPreVisitScreens.map((screen, index) =>
    Object.freeze({
      moduleId: 'M07',
      screenId: screen.screenId,
      route: screen.route,
      title: screen.screenName,
      sequence: index + 1,
      phaseLabel: 'PreVisit'
    })
  ),
  ...frontDeskRuntimeRoutes.map((route, index) =>
    Object.freeze({
      moduleId: 'M08',
      screenId: route.screenId,
      route: route.route,
      title: route.screenName,
      sequence: 5 + index + 1,
      phaseLabel: 'FrontDesk'
    })
  ),
  ...roomingRuntimeRoutes.map((route, index) =>
    Object.freeze({
      moduleId: 'M16',
      screenId: route.screenId,
      route: route.route,
      title: route.screenName,
      sequence: 10 + index + 1,
      phaseLabel: 'Rooming'
    })
  ),
  ...npCockpitRuntimeRoutes.map((route, index) =>
    Object.freeze({
      moduleId: 'M17',
      screenId: route.screenId,
      route: route.route,
      title: route.screenName,
      sequence: 15 + index + 1,
      phaseLabel: 'NP Cockpit'
    })
  ),
  ...m04SyntheticWorkScreens.map((screen, index) =>
    Object.freeze({
      moduleId: 'M04',
      screenId: screen.screenId,
      route: screen.route,
      title: screen.title,
      sequence: 20 + index + 1,
      phaseLabel: 'Work'
    })
  ),
  ...readinessGraphRuntimeRoutes.map((route, index) =>
    Object.freeze({
      moduleId: 'M03',
      screenId: route.screenId,
      route: route.route,
      title: route.screenName,
      sequence: 25 + index + 1,
      phaseLabel: 'Readiness Graph'
    })
  )
]);

export const m04SyntheticWorkScenario = Object.freeze({
  scenarioId: 'm04-synthetic-work-product-slice',
  specGapId: 'SPEC_GAP-0964',
  siteLabel: 'Reference Site 01',
  dayLabel: 'Tomorrow clinic day',
  moduleId: 'M04',
  sourceModuleLabel: 'AURA Work',
  routeCount: m04SyntheticWorkScreens.length,
  visitLabels: Object.freeze(m07SyntheticPreVisitScenario.visits.map((visit) => visit.visitLabel)),
  ownerPods: Object.freeze(['MA Pod 1', 'MA Pod 2', 'MA Pod 3', 'MA Pod 4', 'NP Owner', 'Flow Captain']),
  taskRows: Object.freeze([
    Object.freeze({
      taskKey: 'synthetic-work-task-a',
      taskLabel: 'Scrub blocker review',
      visitLabel: 'Synthetic Patient A',
      ownerLabel: 'MA Pod 1',
      queueLabel: 'PreVisit readiness queue',
      statusLabel: 'review_needed',
      dueWindowLabel: 'before 08:00',
      readinessLabel: 'readiness_yellow',
      slaLabel: 'due_soon',
      escalationLabel: 'flow_captain_review',
      workflowTraceLabel: 'm07_to_m04_visibility_only',
      sourceStatusLabel: 'source_metadata_only',
      dependencyModuleId: 'M07',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      taskKey: 'synthetic-work-task-b',
      taskLabel: 'Front desk exception watch',
      visitLabel: 'Synthetic Patient B',
      ownerLabel: 'MA Pod 2',
      queueLabel: 'FrontDesk readiness queue',
      statusLabel: 'waiting_on_human_review',
      dueWindowLabel: 'arrival window',
      readinessLabel: 'readiness_red',
      slaLabel: 'at_risk',
      escalationLabel: 'front_desk_lead_review',
      workflowTraceLabel: 'm08_dependency_visibility_only',
      sourceStatusLabel: 'source_metadata_only',
      dependencyModuleId: 'M08',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      taskKey: 'synthetic-work-task-c',
      taskLabel: 'Rooming prep dependency',
      visitLabel: 'Synthetic Patient C',
      ownerLabel: 'MA Pod 3',
      queueLabel: 'Rooming handoff queue',
      statusLabel: 'ready_for_review',
      dueWindowLabel: 'before rooming',
      readinessLabel: 'readiness_green',
      slaLabel: 'on_track',
      escalationLabel: 'no_escalation',
      workflowTraceLabel: 'm16_context_visibility_only',
      sourceStatusLabel: 'source_metadata_only',
      dependencyModuleId: 'M16',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      taskKey: 'synthetic-work-task-d',
      taskLabel: 'NP decision-needed context',
      visitLabel: 'Synthetic Patient D',
      ownerLabel: 'NP Owner',
      queueLabel: 'NP review queue',
      statusLabel: 'human_review_required',
      dueWindowLabel: 'before NP enters',
      readinessLabel: 'readiness_black',
      slaLabel: 'blocked',
      escalationLabel: 'collaborating_physician_review',
      workflowTraceLabel: 'm17_supervision_visibility_only',
      sourceStatusLabel: 'source_metadata_only',
      dependencyModuleId: 'M17',
      auditRef: 'not_persisted'
    })
  ]),
  screenPanels: Object.freeze({
    'M04-S01': Object.freeze({
      title: 'Synthetic work queue board',
      roleLabel: 'queue visibility without task mutation',
      rows: Object.freeze([
        'owner and due-window labels',
        'readiness and SLA labels',
        'source-backed dependency module labels',
        'disabled claim, assign, escalate, complete, and audit controls'
      ])
    }),
    'M04-S02': Object.freeze({
      title: 'Synthetic task SLA heatmap',
      roleLabel: 'SLA pressure labels without timer evaluation',
      rows: Object.freeze(['on_track', 'due_soon', 'at_risk', 'blocked'])
    }),
    'M04-S03': Object.freeze({
      title: 'Synthetic workflow run inspector',
      roleLabel: 'workflow run trace labels without workflow execution',
      rows: Object.freeze(['intake visibility', 'readiness dependency', 'rooming handoff', 'NP review'])
    }),
    'M04-S04': Object.freeze({
      title: 'Synthetic escalation chain viewer',
      roleLabel: 'escalation labels without routing or notification',
      rows: Object.freeze(['MA Pod', 'Flow Captain', 'NP Owner', 'Collaborating Physician'])
    }),
    'M04-S05': Object.freeze({
      title: 'Synthetic Temporal execution trace',
      roleLabel: 'Temporal-style trace labels without workers, replay, or dead letters',
      rows: Object.freeze(['scheduled label', 'blocked label', 'review label', 'closed label'])
    })
  }),
  disabledActionLabels: Object.freeze([
    'claim task disabled',
    'assign owner disabled',
    'complete task disabled',
    'escalate task disabled',
    'start workflow disabled',
    'advance workflow disabled',
    'emit event disabled',
    'create dead letter disabled',
    'replay event disabled',
    'write audit note disabled',
    'send message disabled',
    'writeback disabled'
  ]),
  statePack: Object.freeze([
    Object.freeze({ stateKey: 'loading', label: 'loading labels only', behavior: 'show skeleton state without fetching task data' }),
    Object.freeze({ stateKey: 'empty', label: 'empty queue label', behavior: 'show no visible work without creating tasks' }),
    Object.freeze({ stateKey: 'error', label: 'safe error label', behavior: 'show PHI-safe error without payload values' }),
    Object.freeze({ stateKey: 'permission-denied', label: 'permission label only', behavior: 'do not enforce RBAC or reveal data' }),
    Object.freeze({ stateKey: 'offline-degraded', label: 'degraded label', behavior: 'show local synthetic labels only' }),
    Object.freeze({ stateKey: 'human-review-required', label: 'human review label', behavior: 'disable all finalization and routing' })
  ]),
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M04',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M04',
    'apps/web/src/work-shells.mjs',
    'apps/web/src/m04-synthetic-work-slice.mjs',
    'docs/spec-gaps/SPEC_GAP-0964-ordered-product-ui-finalization.md'
  ]),
  safety: m04SyntheticWorkSafety
});

const forbiddenSubstrings = Object.freeze([
  'firstName',
  'lastName',
  'mrn',
  'dateOfBirth',
  'dob',
  'ssn',
  'phone',
  'email',
  'address',
  'externalId',
  'payerId',
  'memberId',
  'claimId',
  'diagnosisText',
  'medicationText',
  'billingText',
  'clinicalText',
  'aiOutput',
  'payloadSnippet',
  'secret',
  'token'
]);

function forbiddenMatchesFor(value) {
  const serialized = JSON.stringify(value).toLowerCase();
  return Object.freeze(forbiddenSubstrings.filter((substring) => serialized.includes(substring.toLowerCase())));
}

export function getM04SyntheticWorkScreen(screenId) {
  return m04SyntheticWorkScreens.find((screen) => screen.screenId === screenId);
}

export function getM04SyntheticWorkTask(taskKey) {
  return m04SyntheticWorkScenario.taskRows.find((task) => task.taskKey === taskKey);
}

export function buildM04SyntheticWorkReport() {
  return Object.freeze({
    scenarioId: m04SyntheticWorkScenario.scenarioId,
    specGapId: m04SyntheticWorkScenario.specGapId,
    screenCount: m04SyntheticWorkScreens.length,
    routeCount: m04SyntheticWorkScenario.routeCount,
    orderedProductRouteCount: m04OrderedProductFinalizationRoutes.length,
    taskCount: m04SyntheticWorkScenario.taskRows.length,
    ownerPodCount: m04SyntheticWorkScenario.ownerPods.length,
    statePackCount: m04SyntheticWorkScenario.statePack.length,
    disabledActionCount: m04SyntheticWorkScenario.disabledActionLabels.length,
    forbiddenMatches: forbiddenMatchesFor(m04SyntheticWorkScenario),
    shellProductBehaviorImplemented: workShellSafety.productBehaviorImplemented,
    productBehaviorImplemented: m04SyntheticWorkSafety.productBehaviorImplemented,
    callsApi: m04SyntheticWorkSafety.callsApi,
    createsTasks: m04SyntheticWorkSafety.createsTasks,
    updatesTasks: m04SyntheticWorkSafety.updatesTasks,
    assignsTasks: m04SyntheticWorkSafety.assignsTasks,
    escalatesTasks: m04SyntheticWorkSafety.escalatesTasks,
    completesTasks: m04SyntheticWorkSafety.completesTasks,
    startsWorkflowRuns: m04SyntheticWorkSafety.startsWorkflowRuns,
    advancesWorkflowRuns: m04SyntheticWorkSafety.advancesWorkflowRuns,
    evaluatesSlaPolicies: m04SyntheticWorkSafety.evaluatesSlaPolicies,
    evaluatesEscalationRules: m04SyntheticWorkSafety.evaluatesEscalationRules,
    emitsEvents: m04SyntheticWorkSafety.emitsEvents,
    consumesEvents: m04SyntheticWorkSafety.consumesEvents,
    createsDeadLetters: m04SyntheticWorkSafety.createsDeadLetters,
    replaysEvents: m04SyntheticWorkSafety.replaysEvents,
    createsAuditRecords: m04SyntheticWorkSafety.createsAuditRecords,
    persistsAuditRecords: m04SyntheticWorkSafety.persistsAuditRecords,
    performsDatabaseAccess: m04SyntheticWorkSafety.performsDatabaseAccess,
    performsWorkflowRouting: m04SyntheticWorkSafety.performsWorkflowRouting,
    performsWriteback: m04SyntheticWorkSafety.performsWriteback,
    sendsPatientCommunications: m04SyntheticWorkSafety.sendsPatientCommunications,
    performsClinicalDecisioning: m04SyntheticWorkSafety.performsClinicalDecisioning,
    performsBillingCodingOrClaimActions: m04SyntheticWorkSafety.performsBillingCodingOrClaimActions,
    performsInfectionControlDecisioning: m04SyntheticWorkSafety.performsInfectionControlDecisioning,
    performsAiBehavior: m04SyntheticWorkSafety.performsAiBehavior
  });
}

export function validateM04SyntheticWorkSlice() {
  const report = buildM04SyntheticWorkReport();
  const errors = [];

  if (report.screenCount !== 5 || report.routeCount !== 5) errors.push('M04 synthetic Work slice must cover five source-backed routes');
  if (report.orderedProductRouteCount !== 30) errors.push('Ordered product UI finalization must cover thirty source-backed routes');
  if (report.taskCount !== 4) errors.push('M04 synthetic Work slice must expose four synthetic task rows');
  if (report.ownerPodCount !== 6) errors.push('M04 synthetic Work slice must expose six owner labels');
  if (report.statePackCount !== 6) errors.push('M04 synthetic Work slice must expose six PHI-safe state labels');
  if (report.disabledActionCount !== 12) errors.push('M04 synthetic Work slice must expose twelve disabled action labels');
  if (report.forbiddenMatches.length !== 0) errors.push(`M04 synthetic Work slice contains forbidden labels: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m04SyntheticWorkSafety)) {
    if (key === 'syntheticDataOnly' || key === 'browserVisibleProductSurface' || key === 'productUiFinalized' || key === 'routeToRouteContextImplemented') {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return Object.freeze({ ok: errors.length === 0, errors: Object.freeze(errors), report });
}
