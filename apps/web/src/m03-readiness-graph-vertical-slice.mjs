import { m04SyntheticWorkScenario } from './m04-synthetic-work-slice.mjs';
import { m08SyntheticFrontDeskScenario } from './m08-synthetic-frontdesk-slice.mjs';
import { m16SyntheticRoomingWorkbench, m17SyntheticNpCockpitReadOnlyWorkbench } from './m16-m17-synthetic-workflows.mjs';
import { m07SyntheticPreVisitScenario } from './m07-synthetic-previsit-slice.mjs';
import { readinessGraphRuntimeRoutes, readinessGraphShellSafety } from './readiness-graph-shells.mjs';

export const m03ReadinessGraphVerticalSliceSafety = Object.freeze({
  ...readinessGraphShellSafety,
  productUiFinalized: true,
  browserVisibleProductSurface: true,
  routeToRouteContextImplemented: true,
  usesM04DependencyContext: true,
  productBehaviorImplemented: false,
  calculatesReadinessScores: false,
  locksReadiness: false,
  evaluatesReadinessDomains: false,
  resolvesBlockingIssues: false,
  validatesSourceLinks: false,
  routesWorkflows: false
});

export const m03ReadinessGraphScreens = Object.freeze(
  readinessGraphRuntimeRoutes.map((route, index) =>
    Object.freeze({
      moduleId: 'M03',
      screenId: route.screenId,
      route: route.route,
      title: route.screenName,
      sequence: index + 1,
      productSurface: 'synthetic_readiness_spine_visibility',
      sourceStatus: 'source_backed_route_runtime_disabled'
    })
  )
);

const screenPanels = Object.freeze({
  'M03-S01': Object.freeze({
    title: 'Visit readiness graph canvas',
    roleLabel: 'dependency graph labels without graph mutation',
    rows: Object.freeze([
      'PreVisit readiness domain label',
      'FrontDesk arrival dependency label',
      'M04 work blocker label',
      'Rooming and NP review continuity label'
    ])
  }),
  'M03-S02': Object.freeze({
    title: 'Score dissection drawer',
    roleLabel: 'score breakdown labels without calculation',
    rows: Object.freeze([
      'clinical readiness label',
      'revenue readiness label',
      'quality readiness label',
      'patient and NP readiness labels'
    ])
  }),
  'M03-S03': Object.freeze({
    title: 'Patient-state timeline',
    roleLabel: 'timeline labels without patient history',
    rows: Object.freeze([
      'PreVisit prep label',
      'FrontDesk readiness label',
      'Rooming handoff label',
      'NP review label'
    ])
  }),
  'M03-S04': Object.freeze({
    title: 'Stop and warning logic panel',
    roleLabel: 'stop/warning labels without stop-rule execution',
    rows: Object.freeze([
      'human review required label',
      'readiness lock disabled label',
      'clinical stop logic disabled label',
      'payer and infection caveat labels'
    ])
  }),
  'M03-S05': Object.freeze({
    title: 'Cross-module dependency view',
    roleLabel: 'cross-module blocker visibility without workflow routing',
    rows: Object.freeze([
      'M07 to M08 to M16 to M17 continuity',
      'M04 task dependency labels',
      'owner and due-window labels',
      'disabled route and audit controls'
    ])
  })
});

export const m03ReadinessGraphVerticalScenario = Object.freeze({
  scenarioId: 'm03-readiness-graph-vertical-slice',
  specGapId: 'SPEC_GAP-0965',
  siteLabel: 'Reference Site 01',
  moduleId: 'M03',
  routeCount: m03ReadinessGraphScreens.length,
  linkedScenarioIds: Object.freeze([
    m07SyntheticPreVisitScenario.scenarioId,
    m08SyntheticFrontDeskScenario.scenarioId,
    m16SyntheticRoomingWorkbench.workbenchId,
    m17SyntheticNpCockpitReadOnlyWorkbench.workbenchId,
    m04SyntheticWorkScenario.scenarioId
  ]),
  visitRows: Object.freeze([
    Object.freeze({
      visitKey: 'readiness-visit-a',
      visitLabel: 'Synthetic Patient A',
      readinessLabel: 'readiness_yellow',
      readinessScoreLabel: '78',
      ownerLabel: 'MA Pod 1',
      dueWindowLabel: 'before 08:00',
      primaryBlockerLabel: 'M04 scrub blocker review',
      sourceStatusLabel: 'source_metadata_only',
      dependencyLabels: Object.freeze(['M07 prep yellow', 'M08 manual review', 'M16 rooming ready', 'M17 NP review ready']),
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      visitKey: 'readiness-visit-b',
      visitLabel: 'Synthetic Patient B',
      readinessLabel: 'readiness_red',
      readinessScoreLabel: '54',
      ownerLabel: 'MA Pod 2',
      dueWindowLabel: 'arrival window',
      primaryBlockerLabel: 'M08 front desk exception watch',
      sourceStatusLabel: 'source_metadata_only',
      dependencyLabels: Object.freeze(['M07 prep red', 'M08 eligibility exception', 'M16 telehealth review', 'M17 supervision review']),
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      visitKey: 'readiness-visit-c',
      visitLabel: 'Synthetic Patient C',
      readinessLabel: 'readiness_green',
      readinessScoreLabel: '91',
      ownerLabel: 'MA Pod 3',
      dueWindowLabel: 'before rooming',
      primaryBlockerLabel: 'M16 rooming prep dependency',
      sourceStatusLabel: 'source_metadata_only',
      dependencyLabels: Object.freeze(['M07 prep green', 'M08 ready', 'M16 rooming review', 'M17 NP context ready']),
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      visitKey: 'readiness-visit-d',
      visitLabel: 'Synthetic Patient D',
      readinessLabel: 'readiness_black',
      readinessScoreLabel: '32',
      ownerLabel: 'NP Owner',
      dueWindowLabel: 'before NP enters',
      primaryBlockerLabel: 'M17 decision-needed context',
      sourceStatusLabel: 'source_metadata_only',
      dependencyLabels: Object.freeze(['M07 prep blocked', 'M08 blocked', 'M16 handoff review', 'M17 collaborating review']),
      auditRef: 'not_persisted'
    })
  ]),
  screenPanels,
  disabledActionLabels: Object.freeze([
    'calculate readiness disabled',
    'lock readiness disabled',
    'resolve blocker disabled',
    'create graph edge disabled',
    'validate source link disabled',
    'route task disabled',
    'emit event disabled',
    'write audit note disabled',
    'writeback disabled'
  ]),
  statePack: Object.freeze([
    Object.freeze({ stateKey: 'loading', label: 'loading graph labels only', behavior: 'show skeleton state without fetching graph data' }),
    Object.freeze({ stateKey: 'empty', label: 'empty graph label', behavior: 'show no dependency graph without creating graph objects' }),
    Object.freeze({ stateKey: 'error', label: 'safe graph error label', behavior: 'show PHI-safe error without raw values' }),
    Object.freeze({ stateKey: 'permission-denied', label: 'permission label only', behavior: 'do not enforce RBAC or reveal sensitive data' }),
    Object.freeze({ stateKey: 'dependency-unresolved', label: 'dependency unresolved label', behavior: 'show owner and due-window labels without routing work' }),
    Object.freeze({ stateKey: 'readiness-lock-disabled', label: 'readiness lock disabled label', behavior: 'disable readiness lock and unlock actions' })
  ]),
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M03',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M03',
    'apps/web/src/readiness-graph-shells.mjs',
    'apps/web/src/m03-readiness-graph-vertical-slice.mjs',
    'docs/spec-gaps/SPEC_GAP-0965-ordered-vertical-slice-continuation.md'
  ]),
  safety: m03ReadinessGraphVerticalSliceSafety
});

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
  'diagnosis',
  'medication',
  'billingText',
  'payload',
  'token',
  'secret'
]);

export function getM03ReadinessGraphScreen(screenId) {
  return m03ReadinessGraphScreens.find((screen) => screen.screenId === screenId) ?? null;
}

export function buildM03ReadinessGraphVerticalReport() {
  return Object.freeze({
    scenarioId: m03ReadinessGraphVerticalScenario.scenarioId,
    moduleId: 'M03',
    routeCount: m03ReadinessGraphScreens.length,
    visitCount: m03ReadinessGraphVerticalScenario.visitRows.length,
    disabledActionCount: m03ReadinessGraphVerticalScenario.disabledActionLabels.length,
    stateCount: m03ReadinessGraphVerticalScenario.statePack.length,
    linkedScenarioCount: m03ReadinessGraphVerticalScenario.linkedScenarioIds.length,
    productBehaviorImplemented: m03ReadinessGraphVerticalSliceSafety.productBehaviorImplemented,
    callsApi: m03ReadinessGraphVerticalSliceSafety.callsApi,
    calculatesReadinessScores: m03ReadinessGraphVerticalSliceSafety.calculatesReadinessScores,
    locksReadiness: m03ReadinessGraphVerticalSliceSafety.locksReadiness,
    routesWorkflows: m03ReadinessGraphVerticalSliceSafety.routesWorkflows
  });
}

export function validateM03ReadinessGraphVerticalSlice() {
  const serialized = JSON.stringify(m03ReadinessGraphVerticalScenario);
  const forbiddenHits = forbiddenSubstrings.filter((value) => serialized.includes(value));
  const flags = buildM03ReadinessGraphVerticalReport();

  return Object.freeze({
    ok:
      m03ReadinessGraphScreens.length === 5 &&
      m03ReadinessGraphVerticalScenario.visitRows.length === 4 &&
      flags.linkedScenarioCount === 5 &&
      flags.productBehaviorImplemented === false &&
      flags.callsApi === false &&
      flags.calculatesReadinessScores === false &&
      flags.locksReadiness === false &&
      flags.routesWorkflows === false &&
      forbiddenHits.length === 0,
    forbiddenHits,
    flags
  });
}
