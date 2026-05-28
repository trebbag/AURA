import { m03ReadinessGraphVerticalScenario } from './m03-readiness-graph-vertical-slice.mjs';
import { m04SyntheticWorkScenario } from './m04-synthetic-work-slice.mjs';
import { m07SyntheticPreVisitScenario } from './m07-synthetic-previsit-slice.mjs';
import { m08SyntheticFrontDeskScenario } from './m08-synthetic-frontdesk-slice.mjs';
import { m11SyntheticRevCycleScenario } from './m11-synthetic-revcycle-slice.mjs';
import { authRuntimeRoutes, authShellSafety } from './auth-shells.mjs';

export const m12SyntheticAuthSafety = Object.freeze({
  ...authShellSafety,
  syntheticDataOnly: true,
  browserVisibleProductSurface: true,
  productUiFinalized: true,
  routeToRouteContextImplemented: true,
  productBehaviorImplemented: false,
  persistsLocalSelection: false,
  callsApi: false,
  callsPayerSystems: false,
  evaluatesPayerRules: false,
  submitsAuthorizations: false,
  ingestsPayerDecisions: false,
  routesReferrals: false,
  checksMedicalNecessity: false,
  determinesMedicalNecessity: false,
  updatesDenialRules: false,
  preventsDenialsAutomatically: false,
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

export const m12SyntheticAuthScreens = Object.freeze(
  authRuntimeRoutes.map((route, index) =>
    Object.freeze({
      moduleId: 'M12',
      screenId: route.screenId,
      route: route.route,
      title: route.screenName,
      sequence: index + 1,
      productSurface: 'synthetic_auth_readiness_workbench',
      sourceStatus: 'source_backed_route_runtime_disabled'
    })
  )
);

const screenPanels = Object.freeze({
  'M12-S01': Object.freeze({
    title: 'Payer rules library',
    roleLabel: 'payer rule packets staged for staff review only',
    rows: Object.freeze([
      'rule source freshness labels',
      'visit-type dependency labels',
      'no payer-rule evaluation',
      'rule publishing and payer calls disabled'
    ])
  }),
  'M12-S02': Object.freeze({
    title: 'Authorization workbench',
    roleLabel: 'authorization readiness without submission',
    rows: Object.freeze([
      'authorization packet completeness labels',
      'human review owner label',
      'no submission or payer decision ingestion',
      'authorization action disabled'
    ])
  }),
  'M12-S03': Object.freeze({
    title: 'Referral tracker',
    roleLabel: 'referral readiness context without routing',
    rows: Object.freeze([
      'referral source status label',
      'front-desk dependency label',
      'owner and due-window label',
      'referral routing disabled'
    ])
  }),
  'M12-S04': Object.freeze({
    title: 'Medical necessity checker',
    roleLabel: 'medical-necessity human-review boundary',
    rows: Object.freeze([
      'evidence readiness label only',
      'medical necessity determination disabled',
      'NP decision-needed label',
      'clinical and billing finalization disabled'
    ])
  }),
  'M12-S05': Object.freeze({
    title: 'Denial-prevention queue',
    roleLabel: 'denial-prevention watchlist without decisioning',
    rows: Object.freeze([
      'preventable-risk label',
      'denial action disabled',
      'appeal and claim behavior disabled',
      'no denial-of-care boundary'
    ])
  })
});

export const m12SyntheticAuthScenario = Object.freeze({
  scenarioId: 'm12-synthetic-auth-full-product-module',
  specGapId: 'not_required_synthetic_ui_local_state_only',
  siteLabel: 'Reference Site 01',
  dayLabel: 'Tomorrow clinic day',
  moduleId: 'M12',
  sourceModuleLabel: 'AURA Auth',
  routeCount: m12SyntheticAuthScreens.length,
  linkedScenarioIds: Object.freeze([
    m07SyntheticPreVisitScenario.scenarioId,
    m08SyntheticFrontDeskScenario.scenarioId,
    m11SyntheticRevCycleScenario.scenarioId,
    m04SyntheticWorkScenario.scenarioId,
    m03ReadinessGraphVerticalScenario.scenarioId
  ]),
  authRows: Object.freeze([
    Object.freeze({
      authKey: 'synthetic-auth-a',
      visitLabel: 'Synthetic Patient A',
      visitTypeLabel: 'AWV plus preventive readiness',
      timeLabel: '08:00',
      ownerLabel: 'Auth Review Lead',
      maOwnerLabel: 'MA Pod 1',
      npOwnerLabel: 'NP Owner',
      readinessLabel: 'readiness_yellow',
      authScoreLabel: '76',
      laneLabel: 'auth_review',
      dueWindowLabel: 'before 07:45',
      ruleStatusLabel: 'rule packet source review',
      authorizationStatusLabel: 'authorization readiness label only',
      referralStatusLabel: 'referral not required label',
      medicalNecessityLabel: 'human review boundary label',
      denialPreventionLabel: 'denial-prevention watch label',
      evidenceLabel: 'source_metadata_only',
      crossModuleLabel: 'M07 prep yellow / M11 estimate review / M03 payer domain visible',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      authKey: 'synthetic-auth-b',
      visitLabel: 'Synthetic Patient B',
      visitTypeLabel: 'TCM readiness',
      timeLabel: '08:30',
      ownerLabel: 'Referral Coordinator',
      maOwnerLabel: 'MA Pod 2',
      npOwnerLabel: 'Supervised NP 1',
      readinessLabel: 'readiness_red',
      authScoreLabel: '49',
      laneLabel: 'referral_watch',
      dueWindowLabel: 'arrival window',
      ruleStatusLabel: 'payer rule freshness unresolved',
      authorizationStatusLabel: 'authorization human review needed',
      referralStatusLabel: 'referral source label incomplete',
      medicalNecessityLabel: 'medical necessity not determined',
      denialPreventionLabel: 'preventable-risk watch label',
      evidenceLabel: 'source_metadata_only',
      crossModuleLabel: 'M08 manual review / M04 task dependency / M17 supervision context',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      authKey: 'synthetic-auth-c',
      visitLabel: 'Synthetic Patient C',
      visitTypeLabel: 'RPM review and chronic follow-up',
      timeLabel: '09:00',
      ownerLabel: 'Payer Rules Lead',
      maOwnerLabel: 'MA Pod 3',
      npOwnerLabel: 'Supervised NP 2',
      readinessLabel: 'readiness_green',
      authScoreLabel: '90',
      laneLabel: 'ready_for_review',
      dueWindowLabel: 'before rooming',
      ruleStatusLabel: 'rule source label reviewed',
      authorizationStatusLabel: 'authorization not required label',
      referralStatusLabel: 'referral source ready label',
      medicalNecessityLabel: 'human review not triggered label',
      denialPreventionLabel: 'low preventable-risk label',
      evidenceLabel: 'source_metadata_only',
      crossModuleLabel: 'M07 prep green / M11 revenue ready / M03 score green',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      authKey: 'synthetic-auth-d',
      visitLabel: 'Synthetic Patient D',
      visitTypeLabel: 'Urgent same-day review',
      timeLabel: '09:30',
      ownerLabel: 'NP Owner',
      maOwnerLabel: 'MA Pod 4',
      npOwnerLabel: 'Supervised NP 3',
      readinessLabel: 'readiness_black',
      authScoreLabel: '29',
      laneLabel: 'human_decision_needed',
      dueWindowLabel: 'before NP enters',
      ruleStatusLabel: 'rule conflict label',
      authorizationStatusLabel: 'authorization deferred by human review',
      referralStatusLabel: 'referral uncertainty label',
      medicalNecessityLabel: 'medical necessity determination disabled',
      denialPreventionLabel: 'denial-prevention human checkpoint',
      evidenceLabel: 'source_metadata_only',
      crossModuleLabel: 'M17 decision-needed context / M03 hard-stop label',
      auditRef: 'not_persisted'
    })
  ]),
  screenPanels,
  disabledActionLabels: Object.freeze([
    'evaluate payer rule disabled',
    'submit authorization disabled',
    'ingest payer decision disabled',
    'route referral disabled',
    'determine medical necessity disabled',
    'update denial rule disabled',
    'call payer system disabled',
    'submit claim disabled',
    'deny care disabled',
    'write audit note disabled',
    'writeback disabled'
  ]),
  statePack: Object.freeze([
    Object.freeze({ stateKey: 'loading', label: 'loading auth labels only', behavior: 'show skeleton state without fetching payer data' }),
    Object.freeze({ stateKey: 'empty', label: 'empty auth queue label', behavior: 'show no visible auth work without creating records' }),
    Object.freeze({ stateKey: 'error', label: 'safe auth error label', behavior: 'show PHI-safe error without raw values' }),
    Object.freeze({ stateKey: 'permission-denied', label: 'permission label only', behavior: 'do not enforce RBAC or reveal payer data' }),
    Object.freeze({ stateKey: 'payer-degraded', label: 'payer degraded label', behavior: 'show local synthetic labels only and do not call payer systems' }),
    Object.freeze({ stateKey: 'human-review-required', label: 'human review label', behavior: 'disable payer, clinical, billing, referral, and denial actions' })
  ]),
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/roadmap/CURRENT_ACTIVE_BUILD.md',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M12',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M12',
    'apps/web/src/auth-shells.mjs',
    'apps/web/src/m12-synthetic-auth-slice.mjs'
  ]),
  safety: m12SyntheticAuthSafety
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

export function getM12SyntheticAuthScreen(screenId) {
  return m12SyntheticAuthScreens.find((screen) => screen.screenId === screenId) ?? null;
}

export function buildM12SyntheticAuthReport() {
  return Object.freeze({
    scenarioId: m12SyntheticAuthScenario.scenarioId,
    moduleId: 'M12',
    routeCount: m12SyntheticAuthScreens.length,
    authRowCount: m12SyntheticAuthScenario.authRows.length,
    disabledActionCount: m12SyntheticAuthScenario.disabledActionLabels.length,
    stateCount: m12SyntheticAuthScenario.statePack.length,
    linkedScenarioCount: m12SyntheticAuthScenario.linkedScenarioIds.length,
    productBehaviorImplemented: m12SyntheticAuthSafety.productBehaviorImplemented,
    callsApi: m12SyntheticAuthSafety.callsApi,
    callsPayerSystems: m12SyntheticAuthSafety.callsPayerSystems,
    submitsAuthorizations: m12SyntheticAuthSafety.submitsAuthorizations,
    routesReferrals: m12SyntheticAuthSafety.routesReferrals,
    determinesMedicalNecessity: m12SyntheticAuthSafety.determinesMedicalNecessity,
    deniesCare: m12SyntheticAuthSafety.deniesCare
  });
}

export function validateM12SyntheticAuthSlice() {
  const serialized = JSON.stringify(m12SyntheticAuthScenario).toLowerCase();
  const forbiddenHits = forbiddenSubstrings.filter((value) => serialized.includes(value));
  const flags = buildM12SyntheticAuthReport();

  return Object.freeze({
    ok:
      m12SyntheticAuthScreens.length === 5 &&
      m12SyntheticAuthScenario.authRows.length === 4 &&
      flags.linkedScenarioCount === 5 &&
      flags.productBehaviorImplemented === false &&
      flags.callsApi === false &&
      flags.callsPayerSystems === false &&
      flags.submitsAuthorizations === false &&
      flags.routesReferrals === false &&
      flags.determinesMedicalNecessity === false &&
      flags.deniesCare === false &&
      forbiddenHits.length === 0,
    forbiddenHits,
    flags
  });
}
