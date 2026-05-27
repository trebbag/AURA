import { commandCenterRuntimeRoutes, commandCenterShellSafety } from './command-center-shells.mjs';
import { qualityGuardRuntimeRoutes, qualityGuardShellSafety } from './qualityguard-shells.mjs';
import { revCycleRuntimeRoutes, revCycleShellSafety } from './revcycle-shells.mjs';
import { syntheticClinicDayScenario } from './synthetic-clinic-day-readiness.mjs';

const commonSafety = Object.freeze({
  syntheticDataOnly: true,
  browserVisibleProductSurface: true,
  routeToRouteContextImplemented: true,
  productBehaviorImplemented: false,
  callsApi: false,
  persistsData: false,
  performsAuthorization: false,
  enforcesRbac: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false
});

function screensFor(moduleId, routeSource, productSurface) {
  return Object.freeze(
    routeSource.map((route, index) =>
      Object.freeze({
        moduleId,
        screenId: route.screenId,
        route: route.route,
        title: route.screenName,
        sequence: index + 1,
        productSurface,
        sourceStatus: 'source_backed_route_runtime_disabled'
      })
    )
  );
}

const m11Screens = screensFor('M11', revCycleRuntimeRoutes, 'synthetic_revenue_readiness_workbench');
const m13Screens = screensFor('M13', qualityGuardRuntimeRoutes, 'synthetic_quality_readiness_workbench');
const m19Screens = screensFor('M19', commandCenterRuntimeRoutes, 'synthetic_command_center_rollup');

const statePack = Object.freeze([
  Object.freeze({ stateKey: 'loading', label: 'loading source labels only', behavior: 'show skeleton state without fetching live data' }),
  Object.freeze({ stateKey: 'empty', label: 'empty queue label', behavior: 'show no synthetic work without creating records' }),
  Object.freeze({ stateKey: 'error', label: 'safe degraded error label', behavior: 'show PHI-safe error without raw values' }),
  Object.freeze({ stateKey: 'permission-denied', label: 'permission label only', behavior: 'do not enforce RBAC or reveal sensitive data' }),
  Object.freeze({ stateKey: 'offline-degraded', label: 'offline review label', behavior: 'show local synthetic labels only' }),
  Object.freeze({ stateKey: 'human-review-required', label: 'human review required', behavior: 'disable finalization, routing, writeback, and message actions' })
]);

export const m11SyntheticRevCycleSafety = Object.freeze({
  ...revCycleShellSafety,
  ...commonSafety,
  productUiFinalized: true,
  checksEligibility: false,
  generatesEstimates: false,
  generatesGoodFaithEstimates: false,
  collectsPayments: false,
  createsPaymentPlans: false,
  routesFinancialAssistance: false,
  finalizesCharges: false,
  finalizesCodes: false,
  submitsClaims: false,
  performsCollectionsPressure: false,
  deniesCare: false
});

export const m13SyntheticQualityGuardSafety = Object.freeze({
  ...qualityGuardShellSafety,
  ...commonSafety,
  productUiFinalized: true,
  performsMeasureEvaluation: false,
  classifiesCareGaps: false,
  createsQualityTasks: false,
  recordsExclusions: false,
  recordsDeclinations: false,
  closesCareGaps: false,
  publishesMeasureVersions: false,
  calculatesQualityScores: false,
  exportsRegistryReports: false,
  submitsQualityReports: false,
  sendsQualityOutreach: false
});

export const m19SyntheticCommandCenterSafety = Object.freeze({
  ...commandCenterShellSafety,
  ...commonSafety,
  productUiFinalized: true,
  predictsDelays: false,
  recommendsOptimization: false,
  approvesInterventions: false,
  changesFlowSequences: false,
  updatesStaffLoad: false,
  runsAutopilotRecommendations: false
});

const m11ScreenPanels = Object.freeze({
  'M11-S01': Object.freeze({
    title: 'Revenue readiness board',
    roleLabel: 'revenue blockers grouped by owner',
    rows: Object.freeze([
      'eligibility review label / no payer call',
      'estimate and GFE readiness label / draft only',
      'patient responsibility review label / no collection pressure',
      'financial assistance routing label / human review required'
    ])
  }),
  'M11-S02': Object.freeze({
    title: 'Estimate and GFE workbench',
    roleLabel: 'draft estimate context without calculation',
    rows: Object.freeze([
      'service mix estimate dependency label',
      'GFE source readiness label',
      'payer and benefit freshness label',
      'generate estimate and send actions disabled'
    ])
  }),
  'M11-S03': Object.freeze({
    title: 'Patient responsibility review',
    roleLabel: 'respectful financial experience boundary',
    rows: Object.freeze([
      'responsibility label without obligation finalization',
      'assistance prompt label',
      'no denial-of-care boundary',
      'payment and collection controls disabled'
    ])
  }),
  'M11-S04': Object.freeze({
    title: 'Payment plan assistant',
    roleLabel: 'payment-plan draft boundary',
    rows: Object.freeze([
      'plan review label only',
      'human approval required label',
      'no payment capture',
      'create payment plan disabled'
    ])
  }),
  'M11-S05': Object.freeze({
    title: 'Financial assistance router',
    roleLabel: 'assistance routing context without routing',
    rows: Object.freeze([
      'assistance eligibility label',
      'front-desk handoff label',
      'revenue owner review label',
      'route assistance disabled'
    ])
  })
});

const m13ScreenPanels = Object.freeze({
  'M13-S01': Object.freeze({
    title: 'QualityGuard registry',
    roleLabel: 'measure context registry without determination',
    rows: Object.freeze([
      'quality readiness label / no closure',
      'measure context label / no evaluation',
      'care gap review label / human review required',
      'outreach and report actions disabled'
    ])
  }),
  'M13-S02': Object.freeze({
    title: 'Care-gap workbench',
    roleLabel: 'care-gap review without classification',
    rows: Object.freeze([
      'care-gap source label',
      'visit readiness dependency label',
      'NP review needed label',
      'classify and close gap disabled'
    ])
  }),
  'M13-S03': Object.freeze({
    title: 'Measure definition studio',
    roleLabel: 'measure draft boundary',
    rows: Object.freeze([
      'measure source metadata label',
      'configuration draft label',
      'simulation disabled label',
      'publish measure disabled'
    ])
  }),
  'M13-S04': Object.freeze({
    title: 'Structured exclusion review',
    roleLabel: 'exclusion placeholder without recording',
    rows: Object.freeze([
      'exclusion evidence label only',
      'human review state label',
      'audit not persisted',
      'record exclusion disabled'
    ])
  }),
  'M13-S05': Object.freeze({
    title: 'Outcome trend explorer',
    roleLabel: 'trend scaffold without outcome calculation',
    rows: Object.freeze([
      'trend source freshness label',
      'registry context label',
      'no quality score calculation',
      'export report disabled'
    ])
  })
});

const m19ScreenPanels = Object.freeze({
  'M19-S01': Object.freeze({
    title: 'Flow command center',
    roleLabel: 'clinic-day flow rollup without intervention',
    rows: Object.freeze([
      'readiness exception rollup label',
      'front-desk and rooming pressure label',
      'NP review blocker label',
      'intervention approval disabled'
    ])
  }),
  'M19-S02': Object.freeze({
    title: 'Dynamic sequence optimizer',
    roleLabel: 'sequence review without optimization',
    rows: Object.freeze([
      'sequence pressure label',
      'dependency warning label',
      'optimizer recommendation disabled',
      'change sequence disabled'
    ])
  }),
  'M19-S03': Object.freeze({
    title: 'Staff load map',
    roleLabel: 'role pressure labels without assignment',
    rows: Object.freeze([
      'NP pod load label',
      'MA pod load label',
      'front desk pressure label',
      'update staff load disabled'
    ])
  }),
  'M19-S04': Object.freeze({
    title: 'Bottleneck root-cause card',
    roleLabel: 'bottleneck source labels without calculation',
    rows: Object.freeze([
      'bottleneck source label',
      'dependency label',
      'human review needed label',
      'root-cause calculation disabled'
    ])
  }),
  'M19-S05': Object.freeze({
    title: 'Autopilot recommendation queue',
    roleLabel: 'autopilot queue disabled by default',
    rows: Object.freeze([
      'recommendation candidate label',
      'human safety review label',
      'autopilot execution disabled',
      'route workflow disabled'
    ])
  })
});

function visitsFor(moduleId) {
  return Object.freeze(
    syntheticClinicDayScenario.visitRows.map((visit, index) =>
      Object.freeze({
        visitKey: `${moduleId.toLowerCase()}-${visit.visitKey}`,
        visitLabel: visit.visitLabel,
        visitTypeLabel: visit.visitTypeLabel,
        dueWindowLabel: visit.dueWindowLabel,
        ownerLabel: visit.ownerLabel,
        readinessLabel: visit.readinessLabel,
        blockerLabel: visit.blockerLabel,
        sourceStatusLabel: 'source_metadata_only',
        auditRef: 'not_persisted',
        priorityLabel: index === 0 ? 'first_wave_review' : index === 1 ? 'exception_watch' : index === 2 ? 'routine_review' : 'human_review_required'
      })
    )
  );
}

function makeScenario({ moduleId, scenarioId, specGapId, screens, safety, title, productMarker, panels, disabledActionLabels, moduleFocus }) {
  return Object.freeze({
    scenarioId,
    specGapId,
    moduleId,
    siteLabel: syntheticClinicDayScenario.siteLabel,
    dayLabel: syntheticClinicDayScenario.dayLabel,
    routeCount: screens.length,
    sourceClinicDayScenarioId: syntheticClinicDayScenario.scenarioId,
    title,
    productMarker,
    moduleFocus,
    visitRows: visitsFor(moduleId),
    screens,
    screenPanels: panels,
    disabledActionLabels,
    statePack,
    sourceArtifacts: Object.freeze([
      'AGENTS.md',
      `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#${moduleId}`,
      `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#${moduleId}`,
      'apps/web/src/synthetic-clinic-day-readiness.mjs',
      'apps/web/src/next-clinic-day-vertical-slices.mjs',
      'docs/spec-gaps/SPEC_GAP-0966-next-clinic-day-vertical-slices.md'
    ]),
    safety
  });
}

export const m11SyntheticRevCycleScenario = makeScenario({
  moduleId: 'M11',
  scenarioId: 'm11-synthetic-revcycle-vertical-slice',
  specGapId: 'SPEC_GAP-0966',
  screens: m11Screens,
  safety: m11SyntheticRevCycleSafety,
  title: 'AURA RevCycle',
  productMarker: 'data-m11-product-ui-finalized',
  panels: m11ScreenPanels,
  moduleFocus: 'revenue readiness, estimates, responsibility, and assistance context',
  disabledActionLabels: Object.freeze([
    'run eligibility disabled',
    'generate estimate disabled',
    'generate GFE disabled',
    'collect payment disabled',
    'create payment plan disabled',
    'route financial assistance disabled',
    'finalize charge disabled',
    'submit claim disabled',
    'write audit note disabled',
    'writeback disabled'
  ])
});

export const m13SyntheticQualityGuardScenario = makeScenario({
  moduleId: 'M13',
  scenarioId: 'm13-synthetic-qualityguard-vertical-slice',
  specGapId: 'SPEC_GAP-0966',
  screens: m13Screens,
  safety: m13SyntheticQualityGuardSafety,
  title: 'AURA QualityGuard',
  productMarker: 'data-m13-product-ui-finalized',
  panels: m13ScreenPanels,
  moduleFocus: 'care-gap readiness, measure context, exclusion review, and outcomes scaffolding',
  disabledActionLabels: Object.freeze([
    'evaluate measure disabled',
    'classify gap disabled',
    'close care gap disabled',
    'record exclusion disabled',
    'publish measure disabled',
    'send outreach disabled',
    'export quality report disabled',
    'write audit note disabled',
    'writeback disabled'
  ])
});

export const m19SyntheticCommandCenterScenario = makeScenario({
  moduleId: 'M19',
  scenarioId: 'm19-synthetic-command-center-vertical-slice',
  specGapId: 'SPEC_GAP-0966',
  screens: m19Screens,
  safety: m19SyntheticCommandCenterSafety,
  title: 'AURA Command Center',
  productMarker: 'data-m19-product-ui-finalized',
  panels: m19ScreenPanels,
  moduleFocus: 'clinic-day flow rollup, load pressure, bottlenecks, and disabled interventions',
  disabledActionLabels: Object.freeze([
    'predict delay disabled',
    'run optimizer disabled',
    'approve intervention disabled',
    'change sequence disabled',
    'update staffing disabled',
    'execute autopilot disabled',
    'route workflow disabled',
    'publish update disabled',
    'write audit note disabled'
  ])
});

export const nextClinicDayVerticalSliceScenarios = Object.freeze([
  m11SyntheticRevCycleScenario,
  m13SyntheticQualityGuardScenario,
  m19SyntheticCommandCenterScenario
]);

const scenariosByModuleId = new Map(nextClinicDayVerticalSliceScenarios.map((scenario) => [scenario.moduleId, scenario]));

const forbiddenSubstrings = Object.freeze([
  'mrn',
  'dob',
  'ssn',
  'address',
  'phone',
  'email',
  'memberId',
  'payerId',
  'claimId',
  'chartId',
  'diagnosisText',
  'medicationText',
  'billingText',
  'payload',
  'token',
  'secret'
]);

export function getNextClinicDayVerticalSliceScenario(moduleId) {
  return scenariosByModuleId.get(moduleId) ?? null;
}

export function getNextClinicDayVerticalSliceScreen(moduleId, screenId) {
  return getNextClinicDayVerticalSliceScenario(moduleId)?.screens.find((screen) => screen.screenId === screenId) ?? null;
}

export function buildNextClinicDayVerticalSlicesReport() {
  const routeCount = nextClinicDayVerticalSliceScenarios.reduce((count, scenario) => count + scenario.routeCount, 0);
  const serialized = JSON.stringify(nextClinicDayVerticalSliceScenarios);

  return Object.freeze({
    scenarioIds: Object.freeze(nextClinicDayVerticalSliceScenarios.map((scenario) => scenario.scenarioId)),
    specGapId: 'SPEC_GAP-0966',
    moduleCount: nextClinicDayVerticalSliceScenarios.length,
    routeCount,
    visitCount: syntheticClinicDayScenario.visitRows.length,
    m11RouteCount: m11Screens.length,
    m13RouteCount: m13Screens.length,
    m19RouteCount: m19Screens.length,
    productBehaviorImplemented: false,
    callsApi: false,
    performsWorkflowRouting: false,
    performsBillingCodingOrClaimActions: false,
    performsClinicalDecisioning: false,
    forbiddenHits: Object.freeze(forbiddenSubstrings.filter((value) => serialized.includes(value)))
  });
}

export function validateNextClinicDayVerticalSlices() {
  const report = buildNextClinicDayVerticalSlicesReport();
  const errors = [];

  if (report.moduleCount !== 3) errors.push('Next clinic-day vertical slices must cover three modules');
  if (report.routeCount !== 15) errors.push('Next clinic-day vertical slices must cover fifteen source-backed routes');
  if (report.visitCount !== 4) errors.push('Next clinic-day vertical slices must reuse four synthetic visit labels');
  if (report.m11RouteCount !== 5 || report.m13RouteCount !== 5 || report.m19RouteCount !== 5) {
    errors.push('M11, M13, and M19 must each expose five source-backed routes');
  }
  if (report.forbiddenHits.length !== 0) errors.push(`Next vertical slice scenarios include forbidden labels: ${report.forbiddenHits.join(', ')}`);

  for (const scenario of nextClinicDayVerticalSliceScenarios) {
    if (scenario.safety.productUiFinalized !== true) errors.push(`${scenario.moduleId} product UI must be finalized`);
    for (const [key, value] of Object.entries(scenario.safety)) {
      if (
        key === 'syntheticDataOnly' ||
        key === 'browserVisibleProductSurface' ||
        key === 'routeToRouteContextImplemented' ||
        key === 'productUiFinalized' ||
        key === 'runtimeAppImplemented' ||
        key === 'runtimeShellImplemented'
      ) {
        continue;
      }
      if (value !== false) errors.push(`${scenario.moduleId}.${key} must remain false`);
    }
  }

  return Object.freeze({ ok: errors.length === 0, errors: Object.freeze(errors), report });
}
