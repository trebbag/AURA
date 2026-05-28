import {
  commandCenterRuntimeRoutes,
  commandCenterShellCatalog,
  commandCenterShellSafety,
  getCommandCenterScreenShell
} from './command-center-shells.mjs';
import { syntheticClinicDayScenario } from './synthetic-clinic-day-readiness.mjs';

export const m19SyntheticCommandCenterSafety = Object.freeze({
  ...commandCenterShellSafety,
  syntheticDataOnly: true,
  browserVisibleProductSurface: true,
  commandCenterReviewImplemented: true,
  designFigmaReady: true,
  localSelectionOnly: true,
  productBehaviorImplemented: false,
  persistsLocalSelection: false,
  callsApi: false,
  performsAuthorization: false,
  enforcesRbac: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  callsExternalSystems: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  readsLiveRtls: false,
  predictsDelays: false,
  calculatesWaitTimes: false,
  recommendsOptimization: false,
  approvesInterventions: false,
  changesFlowSequences: false,
  updatesStaffLoad: false,
  assignsRooms: false,
  rebalancesStaff: false,
  convertsTelehealth: false,
  sendsWaitTimeMessages: false,
  runsAutopilotRecommendations: false,
  opensIncidents: false,
  runsAnalyticsComputation: false
});

export const m19SyntheticCommandCenterContexts = Object.freeze(
  syntheticClinicDayScenario.visitRows.map((visit, index) =>
    Object.freeze({
      contextKey: `command-center-context-${index + 1}`,
      contextLabel: `Synthetic Flow Review ${String.fromCharCode(65 + index)}`,
      sourceVisitLabel: visit.visitLabel,
      siteLabel: syntheticClinicDayScenario.siteLabel,
      podLabel: `NP Pod ${index + 1}`,
      maPodLabel: `MA Pod ${index + 1}`,
      ownerLabel:
        index === 0
          ? 'Flow Captain'
          : index === 1
            ? 'MA Lead'
            : index === 2
              ? 'Clinic Manager'
              : 'Operations Executive',
      readinessLabel: index === 0 ? 'flow_yellow' : index === 1 ? 'flow_green' : index === 2 ? 'flow_red' : 'flow_black',
      dueWindowLabel: visit.dueWindowLabel,
      reviewLabel:
        index === 0
          ? 'clinic flow rollup review'
          : index === 1
            ? 'sequence pressure review'
            : index === 2
              ? 'staff load and bottleneck review'
              : 'autopilot governance review',
      blockerLabel:
        index === 0
          ? 'flow intervention approval blocked'
          : index === 1
            ? 'optimizer recommendation blocked'
            : index === 2
              ? 'staff rebalance and bottleneck calculation blocked'
              : 'autopilot execution blocked',
      sourceLabel:
        index === 0
          ? 'M07 readiness handoff'
          : index === 1
            ? 'M08 front desk pressure'
            : index === 2
              ? 'M16 rooming load context'
              : 'M14 infection safety boundary',
      auditRef: 'not_persisted'
    })
  )
);

const screenConfigById = Object.freeze({
  'M19-S01': Object.freeze({
    screenId: 'M19-S01',
    eyebrow: 'Flow command',
    title: 'Flow Command Center',
    primaryMetric: 'flow rollup',
    boardLabel: 'synthetic flow labels / no intervention approval',
    routeEmphasis:
      'Review clinic-day flow, rooming pressure, schedule risk, and readiness exceptions without live RTLS, wait-time prediction, intervention approval, or workflow routing.',
    surfaceRows: Object.freeze([
      'schedule pressure label / no wait-time prediction',
      'room state label / no room assignment',
      'front desk and rooming pressure label / no workflow routing',
      'intervention candidate label / approval disabled'
    ]),
    disabledActionLabels: Object.freeze([
      'predict delay disabled',
      'approve intervention disabled',
      'assign room disabled',
      'publish flow update disabled',
      'write audit note disabled',
      'message patient disabled'
    ])
  }),
  'M19-S02': Object.freeze({
    screenId: 'M19-S02',
    eyebrow: 'Sequence review',
    title: 'Dynamic Sequence Optimizer',
    primaryMetric: 'sequence pressure',
    boardLabel: 'synthetic sequence labels / no optimization',
    routeEmphasis:
      'Inspect sequence pressure and dependency labels without optimizer execution, patient sequencing changes, telehealth conversion, or schedule mutation.',
    surfaceRows: Object.freeze([
      'sequence pressure label / no optimizer execution',
      'late arrival impact label / no rescheduling',
      'dependency warning label / no routing',
      'telehealth conversion label / conversion disabled'
    ]),
    disabledActionLabels: Object.freeze([
      'run optimizer disabled',
      'change sequence disabled',
      'convert telehealth disabled',
      'reroute rooming disabled',
      'send wait update disabled',
      'write audit note disabled'
    ])
  }),
  'M19-S03': Object.freeze({
    screenId: 'M19-S03',
    eyebrow: 'Staff load',
    title: 'Staff Load Map',
    primaryMetric: 'role pressure',
    boardLabel: 'synthetic staff load labels / no assignment',
    routeEmphasis:
      'Review NP pod, MA pod, front-desk, and support-role pressure labels without staff redeployment, productivity scoring, assignment updates, or RTLS tracking.',
    surfaceRows: Object.freeze([
      'NP pod load label / no productivity scoring',
      'MA pod load label / no assignment update',
      'front desk pressure label / no staffing mutation',
      'support-role coverage label / no staff rebalance'
    ]),
    disabledActionLabels: Object.freeze([
      'update staff load disabled',
      'rebalance staff disabled',
      'assign coverage disabled',
      'track staff location disabled',
      'persist staffing event disabled',
      'write audit note disabled'
    ])
  }),
  'M19-S04': Object.freeze({
    screenId: 'M19-S04',
    eyebrow: 'Bottleneck review',
    title: 'Bottleneck Root-Cause Card',
    primaryMetric: 'bottleneck source',
    boardLabel: 'synthetic bottleneck labels / no calculation',
    routeEmphasis:
      'Surface bottleneck source and recovery labels without root-cause computation, event emission, workflow routing, incident creation, or automated recovery.',
    surfaceRows: Object.freeze([
      'bottleneck source label / no root-cause calculation',
      'dependency label / no event emission',
      'recovery option label / no workflow routing',
      'continuous improvement label / no defect creation'
    ]),
    disabledActionLabels: Object.freeze([
      'calculate root cause disabled',
      'emit bottleneck event disabled',
      'open incident disabled',
      'route recovery workflow disabled',
      'create defect disabled',
      'write audit note disabled'
    ])
  }),
  'M19-S05': Object.freeze({
    screenId: 'M19-S05',
    eyebrow: 'Autopilot queue',
    title: 'Autopilot Recommendation Queue',
    primaryMetric: 'autopilot review',
    boardLabel: 'synthetic autopilot labels / no execution',
    routeEmphasis:
      'Preview governed autopilot candidate labels while Level 5 behavior, recommendations, approvals, rollback, monitoring, and workflow execution remain disabled.',
    surfaceRows: Object.freeze([
      'autopilot candidate label / execution disabled',
      'human safety review label / approval disabled',
      'rollback readiness label / rollback not active',
      'monitoring label / telemetry disabled'
    ]),
    disabledActionLabels: Object.freeze([
      'run autopilot disabled',
      'approve recommendation disabled',
      'execute recovery disabled',
      'activate rollback disabled',
      'publish recommendation disabled',
      'write audit note disabled'
    ])
  })
});

export const m19SyntheticCommandCenterScreens = Object.freeze(
  commandCenterRuntimeRoutes.map((route, index) => {
    const shell = getCommandCenterScreenShell(route.screenId);
    const config = screenConfigById[route.screenId];

    return Object.freeze({
      ...config,
      moduleId: 'M19',
      screenName: route.screenName,
      route: route.route,
      routeIndex: index + 1,
      sourceTrace: shell?.sourceTrace,
      stateKeys: Object.freeze((shell?.states ?? []).map((state) => state.stateKey)),
      productBehaviorImplemented: false
    });
  })
);

export const m19SyntheticCommandCenterScenario = Object.freeze({
  scenarioId: 'M19_SYNTHETIC_COMMAND_CENTER_FULL_PRODUCT_MODULE',
  specGapId: 'SPEC_GAP-0966',
  moduleId: 'M19',
  moduleName: commandCenterShellCatalog.module?.name ?? 'AURA Command Center',
  siteLabel: syntheticClinicDayScenario.siteLabel,
  dayLabel: syntheticClinicDayScenario.dayLabel,
  routeCount: m19SyntheticCommandCenterScreens.length,
  connectedClinicDayRouteCount: 40,
  contexts: m19SyntheticCommandCenterContexts,
  screens: m19SyntheticCommandCenterScreens,
  disabledRuntimeExpansionLabels: Object.freeze([
    'live RTLS ingestion blocked',
    'wait-time prediction blocked',
    'optimization recommendation blocked',
    'intervention approval blocked',
    'room assignment blocked',
    'staff rebalance blocked',
    'workflow routing blocked',
    'patient messaging blocked',
    'autopilot execution blocked',
    'audit persistence blocked'
  ]),
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/spec-index.md',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M19',
    'apps/web/src/command-center-shells.mjs',
    'apps/web/src/synthetic-clinic-day-readiness.mjs',
    'apps/web/src/next-clinic-day-vertical-slices.mjs'
  ]),
  safety: m19SyntheticCommandCenterSafety
});

const allowedTrueFlags = Object.freeze([
  'syntheticDataOnly',
  'browserVisibleProductSurface',
  'commandCenterReviewImplemented',
  'designFigmaReady',
  'localSelectionOnly',
  'runtimeAppImplemented',
  'runtimeShellImplemented'
]);
const allowedNumericFields = Object.freeze(['routeCount', 'connectedClinicDayRouteCount']);
const forbiddenFixtureTerms = Object.freeze([
  'firstName',
  'lastName',
  'patientName',
  'mrn',
  'dateOfBirth',
  'dob',
  'address',
  'phone',
  'email',
  'payerId',
  'memberId',
  'claimId',
  'chartId',
  'payload',
  'token',
  'secret',
  'coordinates',
  'latitude',
  'longitude'
]);

export function getM19SyntheticCommandCenterScreen(screenId) {
  return m19SyntheticCommandCenterScreens.find((screen) => screen.screenId === screenId) ?? null;
}

export function buildM19SyntheticCommandCenterReport() {
  const serialized = JSON.stringify({
    contexts: m19SyntheticCommandCenterScenario.contexts,
    screens: m19SyntheticCommandCenterScenario.screens,
    sourceArtifacts: m19SyntheticCommandCenterScenario.sourceArtifacts
  });
  return Object.freeze({
    scenarioId: m19SyntheticCommandCenterScenario.scenarioId,
    specGapId: m19SyntheticCommandCenterScenario.specGapId,
    moduleId: 'M19',
    routeCount: m19SyntheticCommandCenterScenario.routeCount,
    contextCount: m19SyntheticCommandCenterScenario.contexts.length,
    connectedClinicDayRouteCount: m19SyntheticCommandCenterScenario.connectedClinicDayRouteCount,
    productBehaviorImplemented: false,
    callsApi: false,
    performsWorkflowRouting: false,
    readsLiveRtls: false,
    predictsDelays: false,
    recommendsOptimization: false,
    approvesInterventions: false,
    updatesStaffLoad: false,
    runsAutopilotRecommendations: false,
    forbiddenHits: Object.freeze(forbiddenFixtureTerms.filter((term) => serialized.toLowerCase().includes(term.toLowerCase())))
  });
}

export function validateM19SyntheticCommandCenterSlice() {
  const report = buildM19SyntheticCommandCenterReport();
  const errors = [];

  if (report.routeCount !== 5) errors.push('M19 must expose five source-backed product routes');
  if (report.contextCount !== 4) errors.push('M19 must reuse four synthetic clinic-day flow contexts');
  if (report.forbiddenHits.length !== 0) errors.push(`M19 fixtures include forbidden labels: ${report.forbiddenHits.join(', ')}`);
  for (const screen of m19SyntheticCommandCenterScreens) {
    if (!screen.route.startsWith('/app/m19/')) errors.push(`${screen.screenId} must use an M19 route`);
    if (screen.productBehaviorImplemented !== false) errors.push(`${screen.screenId} product behavior must remain false`);
  }
  for (const [key, value] of Object.entries(m19SyntheticCommandCenterSafety)) {
    if (allowedTrueFlags.includes(key) || allowedNumericFields.includes(key)) continue;
    if (value !== false) errors.push(`M19 safety flag ${key} must remain false`);
  }

  return Object.freeze({ ok: errors.length === 0, errors: Object.freeze(errors), report });
}
