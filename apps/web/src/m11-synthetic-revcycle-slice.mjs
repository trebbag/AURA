import { m03ReadinessGraphVerticalScenario } from './m03-readiness-graph-vertical-slice.mjs';
import { m04SyntheticWorkScenario } from './m04-synthetic-work-slice.mjs';
import { m07SyntheticPreVisitScenario } from './m07-synthetic-previsit-slice.mjs';
import { m08SyntheticFrontDeskScenario } from './m08-synthetic-frontdesk-slice.mjs';
import { m16SyntheticRoomingWorkbench, m17SyntheticNpCockpitReadOnlyWorkbench } from './m16-m17-synthetic-workflows.mjs';
import { revCycleRuntimeRoutes, revCycleShellSafety } from './revcycle-shells.mjs';

export const m11SyntheticRevCycleSafety = Object.freeze({
  ...revCycleShellSafety,
  syntheticDataOnly: true,
  browserVisibleProductSurface: true,
  productUiFinalized: true,
  routeToRouteContextImplemented: true,
  productBehaviorImplemented: false,
  persistsLocalSelection: false,
  callsApi: false,
  callsPayerSystems: false,
  performsEligibilityChecks: false,
  decidesEligibility: false,
  verifiesBenefits: false,
  generatesEstimates: false,
  generatesGoodFaithEstimates: false,
  collectsPayments: false,
  createsPaymentPlans: false,
  routesFinancialAssistance: false,
  performsPayerNoticeDecisioning: false,
  finalizesCharges: false,
  finalizesCodes: false,
  submitsClaims: false,
  performsCollectionsPressure: false,
  deniesCare: false,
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

export const m11SyntheticRevCycleScreens = Object.freeze(
  revCycleRuntimeRoutes.map((route, index) =>
    Object.freeze({
      moduleId: 'M11',
      screenId: route.screenId,
      route: route.route,
      title: route.screenName,
      sequence: index + 1,
      productSurface: 'synthetic_revenue_readiness_workbench',
      sourceStatus: 'source_backed_route_runtime_disabled'
    })
  )
);

const screenPanels = Object.freeze({
  'M11-S01': Object.freeze({
    title: 'Revenue readiness board',
    roleLabel: 'revenue blockers grouped by owner',
    rows: Object.freeze([
      'eligibility and benefits readiness labels',
      'estimate and GFE draft-readiness labels',
      'patient responsibility context without collections pressure',
      'financial-assistance prompt labels for human review'
    ])
  }),
  'M11-S02': Object.freeze({
    title: 'Estimate and GFE workbench',
    roleLabel: 'estimate readiness context without calculation',
    rows: Object.freeze([
      'source freshness label',
      'service mix dependency label',
      'GFE readiness label',
      'generate estimate and send actions disabled'
    ])
  }),
  'M11-S03': Object.freeze({
    title: 'Patient responsibility panel',
    roleLabel: 'respectful financial experience boundary',
    rows: Object.freeze([
      'patient responsibility prep label',
      'assistance prompt label',
      'no denial-of-care boundary',
      'payment and collection controls disabled'
    ])
  }),
  'M11-S04': Object.freeze({
    title: 'Payment-plan assistant',
    roleLabel: 'payment-plan draft boundary',
    rows: Object.freeze([
      'plan review label only',
      'human approval required label',
      'no payment capture',
      'create payment plan disabled'
    ])
  }),
  'M11-S05': Object.freeze({
    title: 'Financial-assistance router',
    roleLabel: 'assistance routing context without routing',
    rows: Object.freeze([
      'assistance readiness label',
      'front-desk handoff label',
      'revenue owner review label',
      'route assistance disabled'
    ])
  })
});

export const m11SyntheticRevCycleScenario = Object.freeze({
  scenarioId: 'm11-synthetic-revcycle-full-product-module',
  specGapId: 'not_required_synthetic_ui_local_state_only',
  siteLabel: 'Reference Site 01',
  dayLabel: 'Tomorrow clinic day',
  moduleId: 'M11',
  sourceModuleLabel: 'AURA RevCycle',
  routeCount: m11SyntheticRevCycleScreens.length,
  linkedScenarioIds: Object.freeze([
    m07SyntheticPreVisitScenario.scenarioId,
    m08SyntheticFrontDeskScenario.scenarioId,
    m16SyntheticRoomingWorkbench.workbenchId,
    m17SyntheticNpCockpitReadOnlyWorkbench.workbenchId,
    m04SyntheticWorkScenario.scenarioId,
    m03ReadinessGraphVerticalScenario.scenarioId
  ]),
  revenueRows: Object.freeze([
    Object.freeze({
      revenueKey: 'synthetic-revenue-a',
      visitLabel: 'Synthetic Patient A',
      visitTypeLabel: 'AWV plus preventive readiness',
      timeLabel: '08:00',
      ownerLabel: 'RevCycle Lead',
      maOwnerLabel: 'MA Pod 1',
      npOwnerLabel: 'NP Owner',
      readinessLabel: 'readiness_yellow',
      revenueScoreLabel: '78',
      laneLabel: 'estimate_review',
      dueWindowLabel: 'before 07:45',
      eligibilityLabel: 'eligibility source freshness review',
      benefitLabel: 'benefit snapshot label only',
      estimateLabel: 'estimate draft readiness label',
      gfeLabel: 'GFE not generated',
      responsibilityLabel: 'responsibility discussion prepared',
      assistanceLabel: 'assistance prompt available for human review',
      noticeLabel: 'payer notice decisioning disabled',
      sourceStatusLabel: 'source_metadata_only',
      crossModuleLabel: 'M07 prep yellow / M08 manual review / M03 revenue domain visible',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      revenueKey: 'synthetic-revenue-b',
      visitLabel: 'Synthetic Patient B',
      visitTypeLabel: 'TCM readiness',
      timeLabel: '08:30',
      ownerLabel: 'FrontDesk Lead',
      maOwnerLabel: 'MA Pod 2',
      npOwnerLabel: 'Supervised NP 1',
      readinessLabel: 'readiness_red',
      revenueScoreLabel: '54',
      laneLabel: 'payer_exception_watch',
      dueWindowLabel: 'arrival window',
      eligibilityLabel: 'manual eligibility review label',
      benefitLabel: 'coordination review label',
      estimateLabel: 'estimate blocked by human review',
      gfeLabel: 'GFE readiness blocked label',
      responsibilityLabel: 'respectful conversation needed',
      assistanceLabel: 'financial-assistance screen suggested label',
      noticeLabel: 'notice review required label',
      sourceStatusLabel: 'source_metadata_only',
      crossModuleLabel: 'M08 exception watch / M04 task dependency / M17 supervision context',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      revenueKey: 'synthetic-revenue-c',
      visitLabel: 'Synthetic Patient C',
      visitTypeLabel: 'RPM review and chronic follow-up',
      timeLabel: '09:00',
      ownerLabel: 'Revenue Analyst',
      maOwnerLabel: 'MA Pod 3',
      npOwnerLabel: 'Supervised NP 2',
      readinessLabel: 'readiness_green',
      revenueScoreLabel: '91',
      laneLabel: 'ready_for_review',
      dueWindowLabel: 'before rooming',
      eligibilityLabel: 'eligibility label reviewed',
      benefitLabel: 'benefit context label ready',
      estimateLabel: 'estimate context ready',
      gfeLabel: 'GFE not applicable label',
      responsibilityLabel: 'responsibility prep complete label',
      assistanceLabel: 'no assistance prompt label',
      noticeLabel: 'notice not needed label',
      sourceStatusLabel: 'source_metadata_only',
      crossModuleLabel: 'M07 prep green / M16 rooming ready / M03 score green',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      revenueKey: 'synthetic-revenue-d',
      visitLabel: 'Synthetic Patient D',
      visitTypeLabel: 'Urgent same-day review',
      timeLabel: '09:30',
      ownerLabel: 'NP Owner',
      maOwnerLabel: 'MA Pod 4',
      npOwnerLabel: 'Supervised NP 3',
      readinessLabel: 'readiness_black',
      revenueScoreLabel: '32',
      laneLabel: 'human_decision_needed',
      dueWindowLabel: 'before NP enters',
      eligibilityLabel: 'eligibility unknown label',
      benefitLabel: 'benefit uncertainty label',
      estimateLabel: 'estimate deferred by urgency label',
      gfeLabel: 'GFE human review required label',
      responsibilityLabel: 'no financial barrier to care label',
      assistanceLabel: 'assistance review required label',
      noticeLabel: 'payer notice boundary label',
      sourceStatusLabel: 'source_metadata_only',
      crossModuleLabel: 'M17 decision-needed context / M03 hard-stop label',
      auditRef: 'not_persisted'
    })
  ]),
  screenPanels,
  disabledActionLabels: Object.freeze([
    'run eligibility disabled',
    'verify benefits disabled',
    'generate estimate disabled',
    'generate GFE disabled',
    'collect payment disabled',
    'create payment plan disabled',
    'route financial assistance disabled',
    'finalize charge disabled',
    'finalize code disabled',
    'submit claim disabled',
    'apply collections pressure disabled',
    'deny care disabled',
    'write audit note disabled',
    'writeback disabled'
  ]),
  statePack: Object.freeze([
    Object.freeze({ stateKey: 'loading', label: 'loading revenue labels only', behavior: 'show skeleton state without fetching payer or payment data' }),
    Object.freeze({ stateKey: 'empty', label: 'empty revenue queue label', behavior: 'show no visible revenue work without creating records' }),
    Object.freeze({ stateKey: 'error', label: 'safe revenue error label', behavior: 'show PHI-safe error without raw values' }),
    Object.freeze({ stateKey: 'permission-denied', label: 'permission label only', behavior: 'do not enforce RBAC or reveal financial data' }),
    Object.freeze({ stateKey: 'payer-degraded', label: 'payer degraded label', behavior: 'show local synthetic labels only and do not call payer systems' }),
    Object.freeze({ stateKey: 'human-review-required', label: 'human review label', behavior: 'disable all finalization, routing, collection, and writeback actions' })
  ]),
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/roadmap/CURRENT_ACTIVE_BUILD.md',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M11',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M11',
    'apps/web/src/revcycle-shells.mjs',
    'apps/web/src/m11-synthetic-revcycle-slice.mjs'
  ]),
  safety: m11SyntheticRevCycleSafety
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
  'secret'
]);

export function getM11SyntheticRevCycleScreen(screenId) {
  return m11SyntheticRevCycleScreens.find((screen) => screen.screenId === screenId) ?? null;
}

export function buildM11SyntheticRevCycleReport() {
  return Object.freeze({
    scenarioId: m11SyntheticRevCycleScenario.scenarioId,
    moduleId: 'M11',
    routeCount: m11SyntheticRevCycleScreens.length,
    revenueRowCount: m11SyntheticRevCycleScenario.revenueRows.length,
    disabledActionCount: m11SyntheticRevCycleScenario.disabledActionLabels.length,
    stateCount: m11SyntheticRevCycleScenario.statePack.length,
    linkedScenarioCount: m11SyntheticRevCycleScenario.linkedScenarioIds.length,
    productBehaviorImplemented: m11SyntheticRevCycleSafety.productBehaviorImplemented,
    callsApi: m11SyntheticRevCycleSafety.callsApi,
    callsPayerSystems: m11SyntheticRevCycleSafety.callsPayerSystems,
    generatesEstimates: m11SyntheticRevCycleSafety.generatesEstimates,
    collectsPayments: m11SyntheticRevCycleSafety.collectsPayments,
    submitsClaims: m11SyntheticRevCycleSafety.submitsClaims,
    deniesCare: m11SyntheticRevCycleSafety.deniesCare
  });
}

export function validateM11SyntheticRevCycleSlice() {
  const serialized = JSON.stringify(m11SyntheticRevCycleScenario).toLowerCase();
  const forbiddenHits = forbiddenSubstrings.filter((value) => serialized.includes(value));
  const flags = buildM11SyntheticRevCycleReport();

  return Object.freeze({
    ok:
      m11SyntheticRevCycleScreens.length === 5 &&
      m11SyntheticRevCycleScenario.revenueRows.length === 4 &&
      flags.linkedScenarioCount === 6 &&
      flags.productBehaviorImplemented === false &&
      flags.callsApi === false &&
      flags.callsPayerSystems === false &&
      flags.generatesEstimates === false &&
      flags.collectsPayments === false &&
      flags.submitsClaims === false &&
      flags.deniesCare === false &&
      forbiddenHits.length === 0,
    forbiddenHits,
    flags
  });
}
