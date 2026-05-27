import {
  chargeIntegrityRuntimeRoutes,
  chargeIntegrityShellCatalog,
  chargeIntegrityShellSafety,
  getChargeIntegrityScreenShell
} from './charge-integrity-shells.mjs';
import { m15SyntheticCareOpsScenario } from './m15-synthetic-careops-slice.mjs';
import { syntheticClinicDayScenario } from './synthetic-clinic-day-readiness.mjs';

export const m21SyntheticChargeIntegritySafety = Object.freeze({
  syntheticDataOnly: true,
  browserVisibleProductSurface: true,
  chargeIntegrityReviewImplemented: true,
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
  scoresClaimReadiness: false,
  createsChargeCandidates: false,
  createsDocumentationHolds: false,
  performsCodingReview: false,
  evaluatesRiskAdjustmentEvidence: false,
  logsDenialRootCause: false,
  submitsClaims: false,
  finalizesCodes: false,
  finalizesCharges: false,
  finalizesMedicalNecessity: false,
  finalizesRiskAdjustment: false,
  appliesCollectionsPressure: false,
  deniesCare: false,
  sendsPayerSubmissions: false,
  runsDenialLearningAutomation: false
});

export const m21SyntheticChargeIntegrityContexts = Object.freeze(
  syntheticClinicDayScenario.visitRows.map((visit, index) =>
    Object.freeze({
      contextKey: `charge-integrity-context-${index + 1}`,
      contextLabel: `Synthetic Charge Review ${String.fromCharCode(65 + index)}`,
      sourceVisitLabel: visit.visitLabel,
      siteLabel: syntheticClinicDayScenario.siteLabel,
      ownerLabel: index % 2 === 0 ? 'Revenue integrity specialist' : 'Billing lead',
      readinessLabel: index === 0 ? 'claimguard_yellow' : index === 1 ? 'claimguard_green' : index === 2 ? 'claimguard_red' : 'claimguard_gray',
      dueWindowLabel: visit.dueWindowLabel,
      reviewLabel:
        index === 0
          ? 'documentation readiness review'
          : index === 1
            ? 'charge candidate review'
            : index === 2
              ? 'risk evidence review'
              : 'denial learning review',
      blockerLabel:
        index === 0
          ? 'documentation hold review blocked'
          : index === 1
            ? 'human coding review required'
            : index === 2
              ? 'risk evidence review blocked'
              : 'denial root-cause review blocked',
      sourceLabel: index === 0 ? 'M07 handoff draft' : index === 1 ? 'M11 revenue readiness' : index === 2 ? 'M15 CareOps context' : 'M19 command rollup',
      auditRef: 'not_persisted'
    })
  )
);

const screenConfigById = Object.freeze({
  'M21-S01': Object.freeze({
    screenId: 'M21-S01',
    eyebrow: 'Prebill readiness',
    title: 'ClaimGuard prebill review board',
    primaryMetric: 'prebill blockers',
    boardLabel: 'synthetic prebill labels / no claim readiness score',
    routeEmphasis: 'Review prebill readiness labels without scoring, holding, releasing, or submitting anything.',
    surfaceRows: Object.freeze([
      'claim readiness label / no score calculation',
      'documentation hold label / no hold creation',
      'coding review label / no code finalization',
      'claim release label / no submission'
    ]),
    disabledActionLabels: Object.freeze([
      'score claim readiness disabled',
      'create documentation hold disabled',
      'release prebill disabled',
      'submit claim disabled',
      'finalize charge disabled',
      'write audit note disabled'
    ])
  }),
  'M21-S02': Object.freeze({
    screenId: 'M21-S02',
    eyebrow: 'Charge candidates',
    title: 'Charge candidate review queue',
    primaryMetric: 'candidate review',
    boardLabel: 'synthetic charge labels / no charge creation',
    routeEmphasis: 'Show charge candidate review labels without creating, approving, or submitting charges.',
    surfaceRows: Object.freeze([
      'candidate source label / no candidate creation',
      'human review label / no charge approval',
      'coding caveat label / no code finalization',
      'writeback label / no PM update'
    ]),
    disabledActionLabels: Object.freeze([
      'create charge candidate disabled',
      'approve charge disabled',
      'finalize code disabled',
      'send to PM disabled',
      'submit claim disabled',
      'write audit note disabled'
    ])
  }),
  'M21-S03': Object.freeze({
    screenId: 'M21-S03',
    eyebrow: 'Documentation gaps',
    title: 'Documentation gap review panel',
    primaryMetric: 'documentation blockers',
    boardLabel: 'synthetic documentation labels / no medical-necessity decision',
    routeEmphasis: 'Surface documentation gap labels without deciding sufficiency, medical necessity, coding, or charges.',
    surfaceRows: Object.freeze([
      'documentation gap label / no sufficiency decision',
      'source evidence label / no clinical interpretation',
      'review-needed label / no provider query',
      'billing boundary label / no charge action'
    ]),
    disabledActionLabels: Object.freeze([
      'create documentation hold disabled',
      'send provider query disabled',
      'decide sufficiency disabled',
      'finalize medical necessity disabled',
      'finalize charge disabled',
      'write audit note disabled'
    ])
  }),
  'M21-S04': Object.freeze({
    screenId: 'M21-S04',
    eyebrow: 'Risk evidence',
    title: 'Risk-adjustment evidence viewer',
    primaryMetric: 'risk review',
    boardLabel: 'synthetic risk evidence labels / no risk-adjustment conclusion',
    routeEmphasis: 'Review risk-evidence source labels without drawing risk-adjustment, diagnosis, or revenue conclusions.',
    surfaceRows: Object.freeze([
      'risk evidence label / no diagnosis conclusion',
      'source freshness label / no chart interpretation',
      'review owner label / no risk adjustment',
      'export label / no payer submission'
    ]),
    disabledActionLabels: Object.freeze([
      'evaluate risk evidence disabled',
      'summarize diagnosis evidence disabled',
      'finalize risk adjustment disabled',
      'export payer file disabled',
      'submit claim disabled',
      'write audit note disabled'
    ])
  }),
  'M21-S05': Object.freeze({
    screenId: 'M21-S05',
    eyebrow: 'Denial learning',
    title: 'Denial learning review console',
    primaryMetric: 'learning review',
    boardLabel: 'synthetic denial labels / no automation',
    routeEmphasis: 'Show denial-learning review labels without logging root cause, changing rules, or automating revenue behavior.',
    surfaceRows: Object.freeze([
      'denial category label / no root-cause logging',
      'fix label / no rule update',
      'training label / no assignment',
      'claim prevention label / no payer action'
    ]),
    disabledActionLabels: Object.freeze([
      'log denial root cause disabled',
      'create denial fix disabled',
      'publish coding rule disabled',
      'assign training disabled',
      'submit appeal disabled',
      'write audit note disabled'
    ])
  })
});

export const m21SyntheticChargeIntegrityScreens = Object.freeze(
  chargeIntegrityRuntimeRoutes.map((route, index) => {
    const shell = getChargeIntegrityScreenShell(route.screenId);
    const config = screenConfigById[route.screenId];

    return Object.freeze({
      ...config,
      moduleId: 'M21',
      screenName: route.screenName,
      route: route.route,
      routeIndex: index + 1,
      sourceTrace: shell?.sourceTrace,
      stateKeys: Object.freeze((shell?.states ?? []).map((state) => state.stateKey)),
      productBehaviorImplemented: false
    });
  })
);

export const m21SyntheticChargeIntegrityScenario = Object.freeze({
  scenarioId: 'M21_SYNTHETIC_CHARGE_INTEGRITY_REVIEW_SLICE',
  specGapId: 'SPEC_GAP-0962',
  moduleId: 'M21',
  moduleName: chargeIntegrityShellCatalog.module?.name ?? 'AURA Charge Integrity',
  siteLabel: syntheticClinicDayScenario.siteLabel,
  dayLabel: syntheticClinicDayScenario.dayLabel,
  routeCount: m21SyntheticChargeIntegrityScreens.length,
  connectedContinuityRouteCount: m15SyntheticCareOpsScenario.combinedContinuityRouteCount,
  combinedRevenueRouteCount: m15SyntheticCareOpsScenario.combinedContinuityRouteCount + m21SyntheticChargeIntegrityScreens.length,
  contexts: m21SyntheticChargeIntegrityContexts,
  screens: m21SyntheticChargeIntegrityScreens,
  disabledRuntimeExpansionLabels: Object.freeze([
    'claim readiness scoring blocked',
    'charge creation blocked',
    'documentation hold creation blocked',
    'coding review completion blocked',
    'medical necessity finalization blocked',
    'risk adjustment finalization blocked',
    'denial root-cause logging blocked',
    'claim submission blocked',
    'payer submission blocked',
    'collections pressure blocked'
  ]),
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/spec-index.md',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
    'apps/web/src/charge-integrity-shells.mjs',
    'apps/web/src/m15-synthetic-careops-slice.mjs'
  ]),
  safety: m21SyntheticChargeIntegritySafety
});

const allowedTrueFlags = Object.freeze(['syntheticDataOnly', 'browserVisibleProductSurface', 'chargeIntegrityReviewImplemented', 'designFigmaReady', 'localSelectionOnly']);
const allowedNumericFields = Object.freeze(['routeCount', 'connectedContinuityRouteCount', 'combinedRevenueRouteCount']);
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

export function getM21SyntheticChargeIntegrityScreen(screenId) {
  return m21SyntheticChargeIntegrityScreens.find((screen) => screen.screenId === screenId);
}

export function buildM21SyntheticChargeIntegrityReport() {
  const falseFlagViolations = Object.entries(m21SyntheticChargeIntegritySafety)
    .filter(([key, value]) => !allowedTrueFlags.includes(key) && value !== false)
    .map(([key]) => key);
  const trueFlagViolations = allowedTrueFlags.filter((key) => m21SyntheticChargeIntegritySafety[key] !== true);

  return Object.freeze({
    scenarioId: m21SyntheticChargeIntegrityScenario.scenarioId,
    specGapId: m21SyntheticChargeIntegrityScenario.specGapId,
    routeCount: m21SyntheticChargeIntegrityScenario.routeCount,
    connectedContinuityRouteCount: m21SyntheticChargeIntegrityScenario.connectedContinuityRouteCount,
    combinedRevenueRouteCount: m21SyntheticChargeIntegrityScenario.combinedRevenueRouteCount,
    contextCount: m21SyntheticChargeIntegrityScenario.contexts.length,
    screenIds: Object.freeze(m21SyntheticChargeIntegrityScreens.map((screen) => screen.screenId)),
    routePaths: Object.freeze(m21SyntheticChargeIntegrityScreens.map((screen) => screen.route)),
    falseFlagViolations: Object.freeze(falseFlagViolations),
    trueFlagViolations: Object.freeze(trueFlagViolations),
    forbiddenMatches: forbiddenMatchesFor(m21SyntheticChargeIntegrityScenario),
    sourceShellProductBehaviorImplemented: chargeIntegrityShellSafety.productBehaviorImplemented,
    productBehaviorImplemented: m21SyntheticChargeIntegritySafety.productBehaviorImplemented
  });
}

export function validateM21SyntheticChargeIntegritySlice() {
  const report = buildM21SyntheticChargeIntegrityReport();
  const errors = [];

  if (report.routeCount !== 5) errors.push('M21 Charge Integrity review slice must cover five source-backed routes');
  if (report.connectedContinuityRouteCount !== 45) errors.push('M21 Charge Integrity review slice must connect to the forty-five-route synthetic continuity workflow');
  if (report.combinedRevenueRouteCount !== 50) errors.push('M21 Charge Integrity review slice must report fifty connected workflow routes');
  if (report.contextCount !== 4) errors.push('M21 Charge Integrity review slice must reuse four synthetic clinic-day contexts');
  if (report.falseFlagViolations.length > 0) errors.push(`M21 Charge Integrity runtime flags must remain false: ${report.falseFlagViolations.join(', ')}`);
  if (report.trueFlagViolations.length > 0) errors.push(`M21 Charge Integrity metadata flags must remain true: ${report.trueFlagViolations.join(', ')}`);
  if (report.forbiddenMatches.length > 0) errors.push(`M21 Charge Integrity fixtures include forbidden labels: ${report.forbiddenMatches.join(', ')}`);
  if (report.sourceShellProductBehaviorImplemented !== false || report.productBehaviorImplemented !== false) {
    errors.push('M21 Charge Integrity product behavior must remain disabled');
  }

  for (const field of allowedNumericFields) {
    if (!Number.isInteger(m21SyntheticChargeIntegrityScenario[field])) errors.push(`${field} must be a deterministic integer`);
  }

  return Object.freeze({ ok: errors.length === 0, errors: Object.freeze(errors), report });
}

export default m21SyntheticChargeIntegrityScenario;
