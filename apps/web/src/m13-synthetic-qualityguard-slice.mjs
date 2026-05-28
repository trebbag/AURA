import { m03ReadinessGraphVerticalScenario } from './m03-readiness-graph-vertical-slice.mjs';
import { m04SyntheticWorkScenario } from './m04-synthetic-work-slice.mjs';
import { m07SyntheticPreVisitScenario } from './m07-synthetic-previsit-slice.mjs';
import { m08SyntheticFrontDeskScenario } from './m08-synthetic-frontdesk-slice.mjs';
import { m11SyntheticRevCycleScenario } from './m11-synthetic-revcycle-slice.mjs';
import { m12SyntheticAuthScenario } from './m12-synthetic-auth-slice.mjs';
import { qualityGuardRuntimeRoutes, qualityGuardShellSafety } from './qualityguard-shells.mjs';

export const m13SyntheticQualityGuardSafety = Object.freeze({
  ...qualityGuardShellSafety,
  syntheticDataOnly: true,
  browserVisibleProductSurface: true,
  productUiFinalized: true,
  routeToRouteContextImplemented: true,
  productBehaviorImplemented: false,
  persistsLocalSelection: false,
  callsApi: false,
  evaluatesMeasures: false,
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

export const m13SyntheticQualityGuardScreens = Object.freeze(
  qualityGuardRuntimeRoutes.map((route, index) =>
    Object.freeze({
      moduleId: 'M13',
      screenId: route.screenId,
      route: route.route,
      title: route.screenName,
      sequence: index + 1,
      productSurface: 'synthetic_qualityguard_readiness_workbench',
      sourceStatus: 'source_backed_route_runtime_disabled'
    })
  )
);

const screenPanels = Object.freeze({
  'M13-S01': Object.freeze({
    title: 'QualityGuard registry',
    roleLabel: 'measure context registry without determination',
    rows: Object.freeze([
      'quality readiness label / no closure',
      'measure context label / no evaluation',
      'care-gap review label / human review required',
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

export const m13SyntheticQualityGuardScenario = Object.freeze({
  scenarioId: 'm13-synthetic-qualityguard-full-product-module',
  specGapId: 'not_required_synthetic_ui_local_state_only',
  siteLabel: 'Reference Site 01',
  dayLabel: 'Tomorrow clinic day',
  moduleId: 'M13',
  sourceModuleLabel: 'AURA QualityGuard',
  routeCount: m13SyntheticQualityGuardScreens.length,
  linkedScenarioIds: Object.freeze([
    m07SyntheticPreVisitScenario.scenarioId,
    m08SyntheticFrontDeskScenario.scenarioId,
    m11SyntheticRevCycleScenario.scenarioId,
    m12SyntheticAuthScenario.scenarioId,
    m04SyntheticWorkScenario.scenarioId,
    m03ReadinessGraphVerticalScenario.scenarioId
  ]),
  qualityRows: Object.freeze([
    Object.freeze({
      qualityKey: 'synthetic-quality-a',
      visitLabel: 'Synthetic Patient A',
      visitTypeLabel: 'AWV plus preventive readiness',
      timeLabel: '08:00',
      ownerLabel: 'Quality Lead',
      maOwnerLabel: 'MA Pod 1',
      npOwnerLabel: 'NP Owner',
      readinessLabel: 'readiness_yellow',
      qualityScoreLabel: '74',
      laneLabel: 'gap_review',
      dueWindowLabel: 'before 07:45',
      measureContextLabel: 'AWV readiness measure context',
      careGapLabel: 'quality gap ready for human review',
      exclusionLabel: 'no exclusion recorded',
      trendLabel: 'trend scaffold source fresh',
      sourceStatusLabel: 'source_metadata_only',
      crossModuleLabel: 'M07 prep yellow / M11 revenue context / M12 auth review / M03 quality domain visible',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      qualityKey: 'synthetic-quality-b',
      visitLabel: 'Synthetic Patient B',
      visitTypeLabel: 'TCM readiness',
      timeLabel: '08:30',
      ownerLabel: 'Quality Analyst',
      maOwnerLabel: 'MA Pod 2',
      npOwnerLabel: 'Supervised NP 1',
      readinessLabel: 'readiness_red',
      qualityScoreLabel: '52',
      laneLabel: 'source_review',
      dueWindowLabel: 'arrival window',
      measureContextLabel: 'TCM source dependency label',
      careGapLabel: 'care-gap source review needed',
      exclusionLabel: 'exclusion evidence placeholder only',
      trendLabel: 'trend source stale label',
      sourceStatusLabel: 'source_metadata_only',
      crossModuleLabel: 'M08 manual review / M04 task dependency / M17 supervision context',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      qualityKey: 'synthetic-quality-c',
      visitLabel: 'Synthetic Patient C',
      visitTypeLabel: 'RPM review and chronic follow-up',
      timeLabel: '09:00',
      ownerLabel: 'Population Health Lead',
      maOwnerLabel: 'MA Pod 3',
      npOwnerLabel: 'Supervised NP 2',
      readinessLabel: 'readiness_green',
      qualityScoreLabel: '89',
      laneLabel: 'ready_for_review',
      dueWindowLabel: 'before rooming',
      measureContextLabel: 'chronic follow-up context ready',
      careGapLabel: 'gap context ready for NP awareness',
      exclusionLabel: 'no exclusion prompt label',
      trendLabel: 'trend context ready label',
      sourceStatusLabel: 'source_metadata_only',
      crossModuleLabel: 'M07 prep green / M16 rooming ready / M03 score green',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      qualityKey: 'synthetic-quality-d',
      visitLabel: 'Synthetic Patient D',
      visitTypeLabel: 'Urgent same-day review',
      timeLabel: '09:30',
      ownerLabel: 'NP Owner',
      maOwnerLabel: 'MA Pod 4',
      npOwnerLabel: 'Supervised NP 3',
      readinessLabel: 'readiness_black',
      qualityScoreLabel: '31',
      laneLabel: 'human_decision_needed',
      dueWindowLabel: 'before NP enters',
      measureContextLabel: 'measure context deferred by urgency',
      careGapLabel: 'care-gap closure disabled',
      exclusionLabel: 'human review checkpoint',
      trendLabel: 'outcome calculation disabled',
      sourceStatusLabel: 'source_metadata_only',
      crossModuleLabel: 'M17 decision-needed context / M03 hard-stop label',
      auditRef: 'not_persisted'
    })
  ]),
  screenPanels,
  disabledActionLabels: Object.freeze([
    'evaluate measure disabled',
    'classify gap disabled',
    'close care gap disabled',
    'record exclusion disabled',
    'record declination disabled',
    'publish measure disabled',
    'send quality outreach disabled',
    'export quality report disabled',
    'submit quality report disabled',
    'write audit note disabled',
    'writeback disabled'
  ]),
  statePack: Object.freeze([
    Object.freeze({ stateKey: 'loading', label: 'loading quality labels only', behavior: 'show skeleton state without fetching registry or payer quality data' }),
    Object.freeze({ stateKey: 'empty', label: 'empty quality queue label', behavior: 'show no visible quality work without creating records' }),
    Object.freeze({ stateKey: 'error', label: 'safe quality error label', behavior: 'show PHI-safe error without raw values' }),
    Object.freeze({ stateKey: 'permission-denied', label: 'permission label only', behavior: 'do not enforce RBAC or reveal quality data' }),
    Object.freeze({ stateKey: 'source-degraded', label: 'quality source degraded label', behavior: 'show local synthetic labels only and do not refresh registries' }),
    Object.freeze({ stateKey: 'human-review-required', label: 'human review label', behavior: 'disable measure, gap, exclusion, outreach, reporting, and writeback actions' })
  ]),
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/roadmap/CURRENT_ACTIVE_BUILD.md',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M13',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M13',
    'apps/web/src/qualityguard-shells.mjs',
    'apps/web/src/m13-synthetic-qualityguard-slice.mjs'
  ]),
  safety: m13SyntheticQualityGuardSafety
});

const forbiddenSubstrings = Object.freeze([
  'mrn',
  'dob',
  'ssn',
  'address',
  'phone',
  'email',
  'member id',
  'payer id',
  'claim id',
  'chart id',
  'diagnosis text',
  'medication text',
  'billing text',
  'payload',
  'token',
  'secret value'
]);

export function getM13SyntheticQualityGuardScreen(screenId) {
  return m13SyntheticQualityGuardScreens.find((screen) => screen.screenId === screenId) ?? null;
}

export function buildM13SyntheticQualityGuardReport() {
  return Object.freeze({
    scenarioId: m13SyntheticQualityGuardScenario.scenarioId,
    moduleId: 'M13',
    routeCount: m13SyntheticQualityGuardScreens.length,
    qualityRowCount: m13SyntheticQualityGuardScenario.qualityRows.length,
    disabledActionCount: m13SyntheticQualityGuardScenario.disabledActionLabels.length,
    stateCount: m13SyntheticQualityGuardScenario.statePack.length,
    linkedScenarioCount: m13SyntheticQualityGuardScenario.linkedScenarioIds.length,
    productBehaviorImplemented: m13SyntheticQualityGuardSafety.productBehaviorImplemented,
    callsApi: m13SyntheticQualityGuardSafety.callsApi,
    evaluatesMeasures: m13SyntheticQualityGuardSafety.evaluatesMeasures,
    classifiesCareGaps: m13SyntheticQualityGuardSafety.classifiesCareGaps,
    recordsExclusions: m13SyntheticQualityGuardSafety.recordsExclusions,
    closesCareGaps: m13SyntheticQualityGuardSafety.closesCareGaps,
    calculatesQualityScores: m13SyntheticQualityGuardSafety.calculatesQualityScores,
    submitsQualityReports: m13SyntheticQualityGuardSafety.submitsQualityReports
  });
}

export function validateM13SyntheticQualityGuardSlice() {
  const serialized = JSON.stringify(m13SyntheticQualityGuardScenario).toLowerCase();
  const forbiddenHits = forbiddenSubstrings.filter((value) => serialized.includes(value));
  const flags = buildM13SyntheticQualityGuardReport();

  return Object.freeze({
    ok:
      m13SyntheticQualityGuardScreens.length === 5 &&
      m13SyntheticQualityGuardScenario.qualityRows.length === 4 &&
      flags.linkedScenarioCount === 6 &&
      flags.productBehaviorImplemented === false &&
      flags.callsApi === false &&
      flags.evaluatesMeasures === false &&
      flags.classifiesCareGaps === false &&
      flags.recordsExclusions === false &&
      flags.closesCareGaps === false &&
      flags.calculatesQualityScores === false &&
      flags.submitsQualityReports === false &&
      forbiddenHits.length === 0,
    forbiddenHits,
    flags
  });
}
