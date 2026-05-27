import {
  m07SyntheticPreVisitScenario,
  m07SyntheticPreVisitScreens,
  m07SyntheticPreVisitSliceSafety
} from './m07-synthetic-previsit-slice.mjs';
import {
  m16SyntheticRoomingScreens,
  m16SyntheticRoomingWorkbench,
  m17SyntheticNpCockpitReadOnlyWorkbench,
  m17SyntheticNpCockpitScreens
} from './m16-m17-synthetic-workflows.mjs';

export const m07M16M17SyntheticClinicWorkflowSafety = Object.freeze({
  ...m07SyntheticPreVisitSliceSafety,
  workflowContinuityImplemented: true,
  designFigmaReady: true,
  routeToRouteContextImplemented: true,
  browserVerificationRequired: true,
  screenshotsRequired: true,
  persistsLocalSelection: false,
  registersRoutes: false,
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
  productBehaviorImplemented: false
});

export const m07M16M17WorkflowMilestones = Object.freeze([
  Object.freeze({
    milestoneId: 'milestone_1_stabilized_baseline',
    label: 'Stabilized M07/M16/M17 baseline',
    status: 'implemented_synthetic_only',
    evidenceLabel: 'all fifteen source-backed routes render synthetic workbench surfaces'
  }),
  Object.freeze({
    milestoneId: 'milestone_2_design_figma_ready',
    label: 'Design and Figma ready handoff',
    status: 'implemented_synthetic_only',
    evidenceLabel: 'handoff docs and route context describe states, actions, and safe data examples'
  }),
  Object.freeze({
    milestoneId: 'milestone_3_first_end_to_end_synthetic_workflow',
    label: 'First end-to-end synthetic clinic workflow',
    status: 'implemented_synthetic_only',
    evidenceLabel: 'PreVisit to Rooming to NP review context is visible without persistence or automation'
  })
]);

const m07Routes = m07SyntheticPreVisitScreens.map((screen, index) =>
  Object.freeze({
    moduleId: 'M07',
    screenId: screen.screenId,
    route: screen.route,
    title: screen.screenName,
    phaseId: 'previsit_preparation',
    phaseLabel: 'M07 PreVisit preparation',
    sequence: index + 1,
    primaryContextLabel: 'staff prep, readiness, huddle, lock, and draft handoff labels'
  })
);

const m16Routes = m16SyntheticRoomingScreens.map((screen, index) =>
  Object.freeze({
    moduleId: 'M16',
    screenId: screen.screenId,
    route: screen.route,
    title: screen.title,
    phaseId: 'rooming_review',
    phaseLabel: 'M16 Rooming review',
    sequence: m07Routes.length + index + 1,
    primaryContextLabel: 'rooming, telehealth, vitals-protocol, standing-order, and final handoff labels'
  })
);

const m17Routes = m17SyntheticNpCockpitScreens.map((screen, index) =>
  Object.freeze({
    moduleId: 'M17',
    screenId: screen.screenId,
    route: screen.route,
    title: screen.title,
    phaseId: 'np_review',
    phaseLabel: 'M17 NP review',
    sequence: m07Routes.length + m16Routes.length + index + 1,
    primaryContextLabel: 'NP agenda, decision-needed, source-linked handoff, and supervision labels'
  })
);

export const m07M16M17SyntheticClinicWorkflowRoutes = Object.freeze([...m07Routes, ...m16Routes, ...m17Routes]);

export const m07M16M17SyntheticClinicWorkflow = Object.freeze({
  workflowId: 'm07-m16-m17-first-end-to-end-synthetic-clinic-workflow',
  specGapRange: 'SPEC_GAP-0947-through-SPEC_GAP-0956',
  sourceModules: Object.freeze(['M07', 'M16', 'M17']),
  routeCount: 15,
  visitCount: m07SyntheticPreVisitScenario.visits.length,
  sourceScenarioId: m07SyntheticPreVisitScenario.scenarioId,
  reviewState: 'human_review_required_before_runtime_expansion',
  designHandoffStatus: 'figma_ready_synthetic_workflow_pack',
  localSelectionPolicy: Object.freeze({
    selectionPersists: false,
    routesWorkflow: false,
    recordsAudit: false,
    writesBack: false,
    sendsMessages: false
  }),
  phaseSummary: Object.freeze([
    Object.freeze({
      phaseId: 'previsit_preparation',
      moduleId: 'M07',
      routeCount: 5,
      roleLabel: 'prepare work before NP entry',
      nextPhaseRoute: '/app/m16/ma-rooming-cockpit'
    }),
    Object.freeze({
      phaseId: 'rooming_review',
      moduleId: 'M16',
      routeCount: 5,
      roleLabel: 'review rooming context without completing rooming',
      previousPhaseRoute: '/app/m07/np-handoff-builder',
      nextPhaseRoute: '/app/m17/np-decision-cockpit'
    }),
    Object.freeze({
      phaseId: 'np_review',
      moduleId: 'M17',
      routeCount: 5,
      roleLabel: 'review source-linked context without decision support',
      previousPhaseRoute: '/app/m16/final-handoff-screen'
    })
  ]),
  routes: m07M16M17SyntheticClinicWorkflowRoutes,
  milestones: m07M16M17WorkflowMilestones,
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/generated/spec-index.md',
    'docs/design-handoff/product-brief.md',
    'docs/design-handoff/route-map.md',
    'docs/design-handoff/screen-inventory.md',
    'docs/design-handoff/data-contracts.md',
    'docs/design-handoff/component-needs.md',
    'docs/design-handoff/figma-prompt.md',
    'docs/design-handoff/backend-boundaries.md',
    'apps/web/src/m07-synthetic-previsit-slice.mjs',
    'apps/web/src/m16-m17-synthetic-workflows.mjs'
  ]),
  safety: m07M16M17SyntheticClinicWorkflowSafety,
  disabledRuntimeExpansionLabels: Object.freeze([
    'persistence blocked',
    'live API wiring blocked',
    'RBAC enforcement blocked',
    'audit persistence blocked',
    'event emission blocked',
    'workflow routing blocked',
    'writeback blocked',
    'patient messaging blocked',
    'AI output blocked',
    'clinical and billing automation blocked'
  ])
});

const forbiddenSubstrings = Object.freeze([
  'patientName',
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

export function getM07M16M17SyntheticClinicWorkflowRoute(screenId) {
  return m07M16M17SyntheticClinicWorkflowRoutes.find((route) => route.screenId === screenId);
}

export function getM07M16M17SyntheticClinicWorkflowPhaseRoutes(phaseId) {
  return Object.freeze(m07M16M17SyntheticClinicWorkflowRoutes.filter((route) => route.phaseId === phaseId));
}

export function buildM07M16M17SyntheticClinicWorkflowReport() {
  return Object.freeze({
    workflowId: m07M16M17SyntheticClinicWorkflow.workflowId,
    specGapRange: m07M16M17SyntheticClinicWorkflow.specGapRange,
    milestoneCount: m07M16M17WorkflowMilestones.length,
    moduleCount: m07M16M17SyntheticClinicWorkflow.sourceModules.length,
    routeCount: m07M16M17SyntheticClinicWorkflowRoutes.length,
    m07RouteCount: m07Routes.length,
    m16RouteCount: m16Routes.length,
    m17RouteCount: m17Routes.length,
    visitCount: m07M16M17SyntheticClinicWorkflow.visitCount,
    designFigmaReady: m07M16M17SyntheticClinicWorkflowSafety.designFigmaReady,
    workflowContinuityImplemented: m07M16M17SyntheticClinicWorkflowSafety.workflowContinuityImplemented,
    routeToRouteContextImplemented: m07M16M17SyntheticClinicWorkflowSafety.routeToRouteContextImplemented,
    browserVerificationRequired: m07M16M17SyntheticClinicWorkflowSafety.browserVerificationRequired,
    screenshotsRequired: m07M16M17SyntheticClinicWorkflowSafety.screenshotsRequired,
    localSelectionPersists: m07M16M17SyntheticClinicWorkflow.localSelectionPolicy.selectionPersists,
    localSelectionRoutesWorkflow: m07M16M17SyntheticClinicWorkflow.localSelectionPolicy.routesWorkflow,
    forbiddenMatches: forbiddenMatchesFor(m07M16M17SyntheticClinicWorkflow),
    productBehaviorImplemented: m07M16M17SyntheticClinicWorkflowSafety.productBehaviorImplemented,
    callsApi: m07M16M17SyntheticClinicWorkflowSafety.callsApi,
    performsAuthorization: m07M16M17SyntheticClinicWorkflowSafety.performsAuthorization,
    enforcesRbac: m07M16M17SyntheticClinicWorkflowSafety.enforcesRbac,
    createsAuditRecords: m07M16M17SyntheticClinicWorkflowSafety.createsAuditRecords,
    persistsAuditRecords: m07M16M17SyntheticClinicWorkflowSafety.persistsAuditRecords,
    performsDatabaseAccess: m07M16M17SyntheticClinicWorkflowSafety.performsDatabaseAccess,
    emitsEvents: m07M16M17SyntheticClinicWorkflowSafety.emitsEvents,
    performsWorkflowRouting: m07M16M17SyntheticClinicWorkflowSafety.performsWorkflowRouting,
    performsWriteback: m07M16M17SyntheticClinicWorkflowSafety.performsWriteback,
    sendsPatientCommunications: m07M16M17SyntheticClinicWorkflowSafety.sendsPatientCommunications,
    performsClinicalDecisioning: m07M16M17SyntheticClinicWorkflowSafety.performsClinicalDecisioning,
    performsBillingCodingOrClaimActions: m07M16M17SyntheticClinicWorkflowSafety.performsBillingCodingOrClaimActions,
    performsInfectionControlDecisioning: m07M16M17SyntheticClinicWorkflowSafety.performsInfectionControlDecisioning,
    performsAiBehavior: m07M16M17SyntheticClinicWorkflowSafety.performsAiBehavior
  });
}

export function validateM07M16M17SyntheticClinicWorkflow() {
  const report = buildM07M16M17SyntheticClinicWorkflowReport();
  const errors = [];

  if (report.milestoneCount !== 3) errors.push('End-to-end synthetic workflow must lock exactly three founder milestones');
  if (report.moduleCount !== 3) errors.push('End-to-end synthetic workflow must cover M07, M16, and M17 only');
  if (report.routeCount !== 15) errors.push('End-to-end synthetic workflow must cover fifteen existing routes');
  if (report.m07RouteCount !== 5 || report.m16RouteCount !== 5 || report.m17RouteCount !== 5) {
    errors.push('End-to-end synthetic workflow must cover five routes per module');
  }
  if (report.visitCount !== 4) errors.push('End-to-end synthetic workflow must reuse the four synthetic M07 visit labels');
  if (report.designFigmaReady !== true) errors.push('Design/Figma readiness flag must be true for this handoff pack');
  if (report.workflowContinuityImplemented !== true) errors.push('Workflow continuity flag must be true');
  if (report.localSelectionPersists !== false) errors.push('Local selection must not persist');
  if (report.localSelectionRoutesWorkflow !== false) errors.push('Local selection must not route workflow');
  if (report.forbiddenMatches.length !== 0) errors.push(`End-to-end synthetic workflow includes forbidden labels: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m07M16M17SyntheticClinicWorkflowSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'localSyntheticWorkflowImplemented' ||
      key === 'productUiRecoveryImplemented' ||
      key === 'workflowContinuityImplemented' ||
      key === 'designFigmaReady' ||
      key === 'routeToRouteContextImplemented' ||
      key === 'browserVerificationRequired' ||
      key === 'screenshotsRequired'
    ) {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (key === 'traceabilityPrimarySurface') {
      if (value !== false) errors.push(`${key} must remain false`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return Object.freeze({ ok: errors.length === 0, errors: Object.freeze(errors), report });
}
