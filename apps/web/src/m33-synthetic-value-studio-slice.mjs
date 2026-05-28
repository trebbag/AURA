import {
  getValueBasedScreenShell,
  valueBasedRuntimeRoutes,
  valueBasedShellCatalog,
  valueBasedShellSafety
} from './value-based-shells.mjs';
import { m21SyntheticChargeIntegrityScenario } from './m21-synthetic-charge-integrity-slice.mjs';
import { syntheticClinicDayScenario } from './synthetic-clinic-day-readiness.mjs';

export const m33SyntheticValueStudioSafety = Object.freeze({
  syntheticDataOnly: true,
  browserVisibleProductSurface: true,
  valueStudioReviewImplemented: true,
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
  importsContracts: false,
  calculatesContractPerformance: false,
  publishesStarsHedisMeasures: false,
  performsRiskAdjustmentActions: false,
  finalizesRiskAdjustment: false,
  updatesAttribution: false,
  closesQualityGaps: false,
  exportsPayerFiles: false,
  modelsIncentives: false,
  determinesIncentives: false,
  sendsPayerSubmissions: false,
  runsAnalyticsComputation: false
});

export const m33SyntheticValueStudioContexts = Object.freeze(
  syntheticClinicDayScenario.visitRows.map((visit, index) =>
    Object.freeze({
      contextKey: `value-studio-context-${index + 1}`,
      contextLabel: `Synthetic Value Review ${String.fromCharCode(65 + index)}`,
      sourceVisitLabel: visit.visitLabel,
      siteLabel: syntheticClinicDayScenario.siteLabel,
      ownerLabel: index === 0 ? 'Value contract lead' : index === 1 ? 'Quality performance lead' : index === 2 ? 'Risk review lead' : 'Payer attribution lead',
      readinessLabel: index === 0 ? 'value_yellow' : index === 1 ? 'value_green' : index === 2 ? 'value_red' : 'value_black',
      dueWindowLabel: visit.dueWindowLabel,
      reviewLabel:
        index === 0
          ? 'contract performance review'
          : index === 1
            ? 'Stars HEDIS review'
            : index === 2
              ? 'risk evidence review'
              : 'attribution and incentive review',
      blockerLabel:
        index === 0
          ? 'contract performance calculation blocked'
          : index === 1
            ? 'quality publication blocked'
            : index === 2
              ? 'risk adjustment finalization blocked'
              : 'attribution and incentive decision blocked',
      sourceLabel: index === 0 ? 'M21 revenue integrity review' : index === 1 ? 'M13 QualityGuard context' : index === 2 ? 'M12 Auth boundary' : 'M19 command rollup',
      auditRef: 'not_persisted'
    })
  )
);

const screenConfigById = Object.freeze({
  'M33-S01': Object.freeze({
    screenId: 'M33-S01',
    eyebrow: 'Contract cockpit',
    title: 'Value-Based Contract Cockpit',
    primaryMetric: 'contract review',
    boardLabel: 'synthetic contract labels / no contract performance calculation',
    routeEmphasis: 'Review value-based contract performance labels without importing contracts, calculating performance, exporting files, or updating payer records.',
    surfaceRows: Object.freeze([
      'contract scorecard label / no performance calculation',
      'payer performance label / no payer submission',
      'measure dependency label / no quality publication',
      'contract event label / no persistence'
    ]),
    disabledActionLabels: Object.freeze([
      'import contracts disabled',
      'calculate contract performance disabled',
      'update payer performance disabled',
      'export payer file disabled',
      'persist contract event disabled',
      'write audit note disabled'
    ])
  }),
  'M33-S02': Object.freeze({
    screenId: 'M33-S02',
    eyebrow: 'Stars and HEDIS',
    title: 'Stars and HEDIS Performance Studio',
    primaryMetric: 'measure review',
    boardLabel: 'synthetic Stars HEDIS labels / no quality publication',
    routeEmphasis: 'Show measure readiness and quality performance labels without evaluating, publishing, closing, or reporting gaps.',
    surfaceRows: Object.freeze([
      'measure readiness label / no measure evaluation',
      'gap file label / no care-gap closure',
      'performance year label / no score calculation',
      'reporting label / no payer submission'
    ]),
    disabledActionLabels: Object.freeze([
      'publish Stars HEDIS measure disabled',
      'calculate quality score disabled',
      'close quality gap disabled',
      'export quality file disabled',
      'submit payer report disabled',
      'write audit note disabled'
    ])
  }),
  'M33-S03': Object.freeze({
    screenId: 'M33-S03',
    eyebrow: 'Risk review',
    title: 'Risk Adjustment Review Board',
    primaryMetric: 'risk review',
    boardLabel: 'synthetic risk labels / no risk adjustment action',
    routeEmphasis: 'Review risk evidence and documentation labels without diagnosis conclusions, risk adjustment finalization, coding, or payer submission.',
    surfaceRows: Object.freeze([
      'risk evidence label / no diagnosis conclusion',
      'source support label / no chart interpretation',
      'documentation label / no code finalization',
      'payer export label / no submission'
    ]),
    disabledActionLabels: Object.freeze([
      'perform risk adjustment actions disabled',
      'finalize risk adjustment disabled',
      'summarize diagnosis evidence disabled',
      'finalize code disabled',
      'export payer file disabled',
      'write audit note disabled'
    ])
  }),
  'M33-S04': Object.freeze({
    screenId: 'M33-S04',
    eyebrow: 'Attribution',
    title: 'Payer Attribution Explorer',
    primaryMetric: 'attribution review',
    boardLabel: 'synthetic attribution labels / no attribution updates',
    routeEmphasis: 'Inspect attribution context and payer panel labels without updating attribution, calling payer systems, or mutating records.',
    surfaceRows: Object.freeze([
      'attribution source label / no attribution update',
      'payer panel label / no payer call',
      'contract alignment label / no contract mutation',
      'patient panel label / no patient record'
    ]),
    disabledActionLabels: Object.freeze([
      'update attribution disabled',
      'call payer system disabled',
      'import roster disabled',
      'match attribution disabled',
      'persist attribution event disabled',
      'write audit note disabled'
    ])
  }),
  'M33-S05': Object.freeze({
    screenId: 'M33-S05',
    eyebrow: 'Incentive model',
    title: 'Incentive Opportunity Modeler',
    primaryMetric: 'incentive review',
    boardLabel: 'synthetic incentive labels / no modeling execution',
    routeEmphasis: 'Preview incentive opportunity labels without modeling financial outcomes, determining incentives, or making payer-performance decisions.',
    surfaceRows: Object.freeze([
      'opportunity label / no incentive model execution',
      'contract lever label / no financial decision',
      'quality dependency label / no gap closure',
      'payout label / no incentive determination'
    ]),
    disabledActionLabels: Object.freeze([
      'models incentives disabled',
      'determine incentive disabled',
      'approve incentive action disabled',
      'publish opportunity disabled',
      'export payer file disabled',
      'write audit note disabled'
    ])
  })
});

export const m33SyntheticValueStudioScreens = Object.freeze(
  valueBasedRuntimeRoutes.map((route, index) => {
    const shell = getValueBasedScreenShell(route.screenId);
    const config = screenConfigById[route.screenId];

    return Object.freeze({
      ...config,
      moduleId: 'M33',
      screenName: route.screenName,
      route: route.route,
      routeIndex: index + 1,
      sourceTrace: shell?.sourceTrace,
      stateKeys: Object.freeze((shell?.states ?? []).map((state) => state.stateKey)),
      productBehaviorImplemented: false
    });
  })
);

export const m33SyntheticValueStudioScenario = Object.freeze({
  scenarioId: 'M33_SYNTHETIC_VALUE_STUDIO_FULL_PRODUCT_MODULE',
  specGapId: 'SPEC_GAP-0986',
  moduleId: 'M33',
  moduleName: valueBasedShellCatalog.module?.name ?? 'AURA Value-Based Contract',
  siteLabel: syntheticClinicDayScenario.siteLabel,
  dayLabel: syntheticClinicDayScenario.dayLabel,
  routeCount: m33SyntheticValueStudioScreens.length,
  connectedRevenueRouteCount: m21SyntheticChargeIntegrityScenario.combinedRevenueRouteCount,
  combinedRevenueRouteCount: m21SyntheticChargeIntegrityScenario.combinedRevenueRouteCount + m33SyntheticValueStudioScreens.length,
  contexts: m33SyntheticValueStudioContexts,
  screens: m33SyntheticValueStudioScreens,
  disabledRuntimeExpansionLabels: Object.freeze([
    'contract import blocked',
    'contract performance calculation blocked',
    'Stars HEDIS publication blocked',
    'quality gap closure blocked',
    'risk adjustment action blocked',
    'risk adjustment finalization blocked',
    'attribution update blocked',
    'payer export blocked',
    'incentive modeling blocked',
    'payer submission blocked'
  ]),
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/spec-index.md',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
    'apps/web/src/value-based-shells.mjs',
    'apps/web/src/m21-synthetic-charge-integrity-slice.mjs'
  ]),
  safety: m33SyntheticValueStudioSafety
});

const allowedTrueFlags = Object.freeze(['syntheticDataOnly', 'browserVisibleProductSurface', 'valueStudioReviewImplemented', 'designFigmaReady', 'localSelectionOnly']);
const allowedNumericFields = Object.freeze(['routeCount', 'connectedRevenueRouteCount', 'combinedRevenueRouteCount']);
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
  const serialized = JSON.stringify(value);
  return Object.freeze(forbiddenFixtureTerms.filter((term) => serialized.includes(term)));
}

export function getM33SyntheticValueStudioScreen(screenId) {
  return m33SyntheticValueStudioScreens.find((screen) => screen.screenId === screenId);
}

export function buildM33SyntheticValueStudioReport() {
  const falseFlagViolations = Object.entries(m33SyntheticValueStudioSafety)
    .filter(([key, value]) => !allowedTrueFlags.includes(key) && value !== false)
    .map(([key]) => key);
  const trueFlagViolations = allowedTrueFlags.filter((key) => m33SyntheticValueStudioSafety[key] !== true);

  return Object.freeze({
    scenarioId: m33SyntheticValueStudioScenario.scenarioId,
    specGapId: m33SyntheticValueStudioScenario.specGapId,
    routeCount: m33SyntheticValueStudioScenario.routeCount,
    connectedRevenueRouteCount: m33SyntheticValueStudioScenario.connectedRevenueRouteCount,
    combinedRevenueRouteCount: m33SyntheticValueStudioScenario.combinedRevenueRouteCount,
    contextCount: m33SyntheticValueStudioScenario.contexts.length,
    screenIds: Object.freeze(m33SyntheticValueStudioScreens.map((screen) => screen.screenId)),
    routePaths: Object.freeze(m33SyntheticValueStudioScreens.map((screen) => screen.route)),
    falseFlagViolations: Object.freeze(falseFlagViolations),
    trueFlagViolations: Object.freeze(trueFlagViolations),
    forbiddenMatches: forbiddenMatchesFor(m33SyntheticValueStudioScenario),
    sourceShellProductBehaviorImplemented: valueBasedShellSafety.productBehaviorImplemented,
    productBehaviorImplemented: m33SyntheticValueStudioSafety.productBehaviorImplemented
  });
}

export function validateM33SyntheticValueStudioSlice() {
  const report = buildM33SyntheticValueStudioReport();
  const errors = [];

  if (report.routeCount !== 5) errors.push('M33 Value Studio product module must cover five source-backed routes');
  if (report.connectedRevenueRouteCount !== 50) errors.push('M33 Value Studio product module must connect to the fifty-route synthetic revenue workflow');
  if (report.combinedRevenueRouteCount !== 55) errors.push('M33 Value Studio product module must report fifty-five connected revenue workflow routes');
  if (report.contextCount !== 4) errors.push('M33 Value Studio product module must reuse four synthetic clinic-day contexts');
  if (report.falseFlagViolations.length > 0) errors.push(`M33 Value Studio runtime flags must remain false: ${report.falseFlagViolations.join(', ')}`);
  if (report.trueFlagViolations.length > 0) errors.push(`M33 Value Studio metadata flags must remain true: ${report.trueFlagViolations.join(', ')}`);
  if (report.forbiddenMatches.length > 0) errors.push(`M33 Value Studio fixtures include forbidden labels: ${report.forbiddenMatches.join(', ')}`);
  if (report.sourceShellProductBehaviorImplemented !== false || report.productBehaviorImplemented !== false) {
    errors.push('M33 Value Studio product behavior must remain disabled');
  }

  for (const field of allowedNumericFields) {
    if (!Number.isInteger(m33SyntheticValueStudioScenario[field])) errors.push(`${field} must be a deterministic integer`);
  }

  return Object.freeze({ ok: errors.length === 0, errors: Object.freeze(errors), report });
}

export default m33SyntheticValueStudioScenario;
