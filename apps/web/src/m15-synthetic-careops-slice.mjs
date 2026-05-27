import {
  careOpsRuntimeRoutes,
  careOpsShellCatalog,
  careOpsShellSafety,
  getCareOpsScreenShell
} from './careops-shells.mjs';
import {
  syntheticClinicDayScenario,
  syntheticClinicDayWorkflowRoutes
} from './synthetic-clinic-day-readiness.mjs';

export const m15SyntheticCareOpsSafety = Object.freeze({
  syntheticDataOnly: true,
  browserVisibleProductSurface: true,
  careOpsContinuityImplemented: true,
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
  detectsCareManagementEligibility: false,
  determinesClinicalAppropriateness: false,
  determinesPayerCoverage: false,
  activatesCarePrograms: false,
  performsCareManagementEnrollment: false,
  capturesConsent: false,
  createsCarePlans: false,
  approvesCarePlans: false,
  opensMonthlyServicePeriods: false,
  tracksMonthlyActivity: false,
  tracksTimeThresholds: false,
  calculatesBillingReadiness: false,
  detectsDuplicateBillingRisk: false,
  startsTcmWorkflow: false,
  assignsRpmDevices: false,
  routesCareManagementTasks: false,
  performsPatientOutreach: false
});

export const m15SyntheticCareOpsContexts = Object.freeze(
  syntheticClinicDayScenario.visitRows.map((visit, index) =>
    Object.freeze({
      contextKey: `careops-context-${index + 1}`,
      contextLabel: `Synthetic CareOps Context ${String.fromCharCode(65 + index)}`,
      sourceVisitLabel: visit.visitLabel,
      siteLabel: syntheticClinicDayScenario.siteLabel,
      ownerLabel: index % 2 === 0 ? 'RN care manager' : 'Care manager',
      readinessLabel: index === 0 ? 'careops_yellow' : index === 1 ? 'careops_green' : index === 2 ? 'careops_red' : 'careops_gray',
      dueWindowLabel: visit.dueWindowLabel,
      opportunityLabel:
        index === 0
          ? 'program review label'
          : index === 1
            ? 'transition follow-up label'
            : index === 2
              ? 'device readiness review label'
              : 'monthly support review label',
      blockerLabel:
        index === 0
          ? 'consent review blocked'
          : index === 1
            ? 'source freshness review open'
            : index === 2
              ? 'coverage review blocked'
              : 'care-plan approval blocked',
      sourceLabel: index === 0 ? 'M03 readiness spine' : index === 1 ? 'M07 handoff draft' : index === 2 ? 'M11 revenue readiness' : 'M13 quality context',
      auditRef: 'not_persisted'
    })
  )
);

const screenConfigById = Object.freeze({
  'M15-S01': Object.freeze({
    screenId: 'M15-S01',
    eyebrow: 'Opportunity registry',
    title: 'CareOps opportunity registry',
    primaryMetric: 'review queue',
    boardLabel: 'synthetic opportunity labels / no eligibility detection',
    routeEmphasis: 'Find source-labeled care-management opportunities without determining eligibility or coverage.',
    surfaceRows: Object.freeze([
      'program candidate label / no eligibility detection',
      'consent readiness label / no consent capture',
      'coverage caveat label / no payer decision',
      'duplicate review label / no billing clearance'
    ]),
    disabledActionLabels: Object.freeze([
      'detect eligibility disabled',
      'start enrollment disabled',
      'capture consent disabled',
      'route outreach disabled',
      'clear duplicate review disabled',
      'write audit note disabled'
    ])
  }),
  'M15-S02': Object.freeze({
    screenId: 'M15-S02',
    eyebrow: 'TCM continuity',
    title: 'TCM command flow review',
    primaryMetric: 'transition review',
    boardLabel: 'synthetic transition labels / no TCM workflow start',
    routeEmphasis: 'Show transition follow-up readiness without starting contact tasks or determining medical need.',
    surfaceRows: Object.freeze([
      'discharge source label / no ADT ingestion',
      'contact preparation label / no patient outreach',
      'face-to-face window label / no scheduling',
      'duplicate TCM label / no billing decision'
    ]),
    disabledActionLabels: Object.freeze([
      'start TCM workflow disabled',
      'prepare contact message disabled',
      'schedule follow-up disabled',
      'complete medication review disabled',
      'clear duplicate TCM disabled',
      'write audit note disabled'
    ])
  }),
  'M15-S03': Object.freeze({
    screenId: 'M15-S03',
    eyebrow: 'CCM/APCM enrollment',
    title: 'Enrollment readiness panel',
    primaryMetric: 'enrollment blockers',
    boardLabel: 'synthetic enrollment labels / no program activation',
    routeEmphasis: 'Separate consent, care-plan, coverage, and human-review labels before any enrollment can exist.',
    surfaceRows: Object.freeze([
      'consent needed label / no capture',
      'care-plan draft label / no approval',
      'coverage caveat label / no payer decision',
      'supervision review label / no clinical conclusion'
    ]),
    disabledActionLabels: Object.freeze([
      'activate program disabled',
      'enroll context disabled',
      'capture consent disabled',
      'approve care plan disabled',
      'send enrollment note disabled',
      'write audit note disabled'
    ])
  }),
  'M15-S04': Object.freeze({
    screenId: 'M15-S04',
    eyebrow: 'RPM readiness',
    title: 'RPM device readiness board',
    primaryMetric: 'device review',
    boardLabel: 'synthetic RPM labels / no device assignment',
    routeEmphasis: 'Show device-readiness and escalation labels without assigning devices or monitoring transmissions.',
    surfaceRows: Object.freeze([
      'device fit label / no assignment',
      'transmission readiness label / no ingestion',
      'escalation path label / no alert routing',
      'monthly communication label / no time tracking'
    ]),
    disabledActionLabels: Object.freeze([
      'assign RPM device disabled',
      'start monitoring disabled',
      'route alert disabled',
      'log monthly activity disabled',
      'calculate billing readiness disabled',
      'write audit note disabled'
    ])
  }),
  'M15-S05': Object.freeze({
    screenId: 'M15-S05',
    eyebrow: 'Care plan draft',
    title: 'Care plan draft builder',
    primaryMetric: 'draft sections',
    boardLabel: 'synthetic care-plan labels / no approval',
    routeEmphasis: 'Preview safe care-plan sections as review labels without clinical approval, writeback, or patient messaging.',
    surfaceRows: Object.freeze([
      'draft goal label / no clinical approval',
      'staff task label / no routing',
      'source evidence label / no EHR writeback',
      'monthly period label / no period opening'
    ]),
    disabledActionLabels: Object.freeze([
      'create care plan disabled',
      'approve care plan disabled',
      'publish handoff disabled',
      'open monthly period disabled',
      'send message disabled',
      'write audit note disabled'
    ])
  })
});

export const m15SyntheticCareOpsScreens = Object.freeze(
  careOpsRuntimeRoutes.map((route, index) => {
    const shell = getCareOpsScreenShell(route.screenId);
    const config = screenConfigById[route.screenId];

    return Object.freeze({
      ...config,
      moduleId: 'M15',
      screenName: route.screenName,
      route: route.route,
      routeIndex: index + 1,
      sourceTrace: shell?.sourceTrace,
      stateKeys: Object.freeze((shell?.states ?? []).map((state) => state.stateKey)),
      productBehaviorImplemented: false
    });
  })
);

export const m15SyntheticCareOpsScenario = Object.freeze({
  scenarioId: 'M15_SYNTHETIC_CAREOPS_CONTINUITY_SLICE',
  specGapId: 'SPEC_GAP-0961',
  moduleId: 'M15',
  moduleName: careOpsShellCatalog.module?.name ?? 'AURA CareOps',
  siteLabel: syntheticClinicDayScenario.siteLabel,
  dayLabel: syntheticClinicDayScenario.dayLabel,
  routeCount: m15SyntheticCareOpsScreens.length,
  connectedClinicDayRouteCount: syntheticClinicDayWorkflowRoutes.length,
  combinedContinuityRouteCount: syntheticClinicDayWorkflowRoutes.length + m15SyntheticCareOpsScreens.length,
  contexts: m15SyntheticCareOpsContexts,
  screens: m15SyntheticCareOpsScreens,
  disabledRuntimeExpansionLabels: Object.freeze([
    'eligibility detection blocked',
    'program activation blocked',
    'consent capture blocked',
    'care-plan approval blocked',
    'monthly time tracking blocked',
    'billing readiness calculation blocked',
    'duplicate-billing clearance blocked',
    'TCM workflow start blocked',
    'RPM device assignment blocked',
    'patient outreach blocked'
  ]),
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/spec-index.md',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
    'apps/web/src/careops-shells.mjs',
    'apps/web/src/synthetic-clinic-day-readiness.mjs'
  ]),
  safety: m15SyntheticCareOpsSafety
});

const allowedTrueFlags = Object.freeze(['syntheticDataOnly', 'browserVisibleProductSurface', 'careOpsContinuityImplemented', 'designFigmaReady', 'localSelectionOnly']);
const allowedNumericFields = Object.freeze(['routeCount', 'connectedClinicDayRouteCount', 'combinedContinuityRouteCount']);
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

export function getM15SyntheticCareOpsScreen(screenId) {
  return m15SyntheticCareOpsScreens.find((screen) => screen.screenId === screenId);
}

export function buildM15SyntheticCareOpsReport() {
  const falseFlagViolations = Object.entries(m15SyntheticCareOpsSafety)
    .filter(([key, value]) => !allowedTrueFlags.includes(key) && value !== false)
    .map(([key]) => key);
  const trueFlagViolations = allowedTrueFlags.filter((key) => m15SyntheticCareOpsSafety[key] !== true);

  return Object.freeze({
    scenarioId: m15SyntheticCareOpsScenario.scenarioId,
    specGapId: m15SyntheticCareOpsScenario.specGapId,
    routeCount: m15SyntheticCareOpsScenario.routeCount,
    connectedClinicDayRouteCount: m15SyntheticCareOpsScenario.connectedClinicDayRouteCount,
    combinedContinuityRouteCount: m15SyntheticCareOpsScenario.combinedContinuityRouteCount,
    contextCount: m15SyntheticCareOpsScenario.contexts.length,
    screenIds: Object.freeze(m15SyntheticCareOpsScreens.map((screen) => screen.screenId)),
    routePaths: Object.freeze(m15SyntheticCareOpsScreens.map((screen) => screen.route)),
    falseFlagViolations: Object.freeze(falseFlagViolations),
    trueFlagViolations: Object.freeze(trueFlagViolations),
    forbiddenMatches: forbiddenMatchesFor(m15SyntheticCareOpsScenario),
    sourceShellProductBehaviorImplemented: careOpsShellSafety.productBehaviorImplemented,
    productBehaviorImplemented: m15SyntheticCareOpsSafety.productBehaviorImplemented
  });
}

export function validateM15SyntheticCareOpsSlice() {
  const report = buildM15SyntheticCareOpsReport();
  const errors = [];

  if (report.routeCount !== 5) errors.push('M15 CareOps continuity slice must cover five source-backed routes');
  if (report.connectedClinicDayRouteCount !== 40) errors.push('M15 CareOps continuity slice must connect to the forty-route clinic-day workflow');
  if (report.combinedContinuityRouteCount !== 45) errors.push('M15 CareOps continuity slice must report forty-five connected workflow routes');
  if (report.contextCount !== 4) errors.push('M15 CareOps continuity slice must reuse four synthetic clinic-day contexts');
  if (report.falseFlagViolations.length > 0) errors.push(`M15 CareOps runtime flags must remain false: ${report.falseFlagViolations.join(', ')}`);
  if (report.trueFlagViolations.length > 0) errors.push(`M15 CareOps metadata flags must remain true: ${report.trueFlagViolations.join(', ')}`);
  if (report.forbiddenMatches.length > 0) errors.push(`M15 CareOps fixtures include forbidden labels: ${report.forbiddenMatches.join(', ')}`);
  if (report.sourceShellProductBehaviorImplemented !== false || report.productBehaviorImplemented !== false) {
    errors.push('M15 CareOps product behavior must remain disabled');
  }

  for (const field of allowedNumericFields) {
    if (!Number.isInteger(m15SyntheticCareOpsScenario[field])) errors.push(`${field} must be a deterministic integer`);
  }

  return Object.freeze({ ok: errors.length === 0, errors: Object.freeze(errors), report });
}

export default m15SyntheticCareOpsScenario;
