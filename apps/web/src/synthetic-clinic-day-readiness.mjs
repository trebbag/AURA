import { commandCenterRuntimeRoutes } from './command-center-shells.mjs';
import { frontDeskRuntimeRoutes } from './frontdesk-shells.mjs';
import { m07M16M17SyntheticClinicWorkflow, m07M16M17SyntheticClinicWorkflowRoutes } from './m07-m16-m17-synthetic-clinic-workflow.mjs';
import { m07SyntheticPreVisitScenario } from './m07-synthetic-previsit-slice.mjs';
import { qualityGuardRuntimeRoutes } from './qualityguard-shells.mjs';
import { readinessGraphRuntimeRoutes } from './readiness-graph-shells.mjs';
import { revCycleRuntimeRoutes } from './revcycle-shells.mjs';

export const syntheticClinicDaySafety = Object.freeze({
  syntheticDataOnly: true,
  clinicDayReadinessImplemented: true,
  browserVisibleProductSurface: true,
  designFigmaReady: true,
  routeToRouteContextImplemented: true,
  productBehaviorImplemented: false,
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
  finalizesEligibility: false,
  finalizesQualityGaps: false,
  finalizesRevenueActions: false,
  finalizesFlowInterventions: false,
  runsAutopilotRecommendations: false
});

const moduleConfigs = Object.freeze({
  M03: Object.freeze({
    moduleId: 'M03',
    phaseId: 'readiness_spine',
    phaseLabel: 'Readiness spine',
    roleLabel: 'shared readiness and dependency context',
    shortLabel: 'Readiness',
    navLabel: 'Readiness Graph',
    routeSource: readinessGraphRuntimeRoutes,
    title: 'Clinic-day readiness spine',
    subtitle:
      'See synthetic readiness domains, dependency blockers, stop/warning labels, and source-linked review needs before the clinic day starts.',
    safeNote:
      'Synthetic review mode: readiness scores, stop logic, graph mutation, confidence scoring, readiness locks, audit, APIs, events, workflow routing, and product behavior remain disabled.',
    primaryMetric: 'readiness domains',
    moduleStatus: 'dependency review labels only',
    actionTitle: 'Disabled readiness actions',
    disabledActionLabels: Object.freeze([
      'calculate readiness disabled',
      'lock readiness disabled',
      'create blocker disabled',
      'resolve blocker disabled',
      'save graph disabled',
      'write audit note disabled'
    ]),
    surfaceRows: Object.freeze([
      'clinical readiness label / human review required',
      'revenue readiness label / estimate dependency open',
      'quality readiness label / measure context only',
      'front-desk readiness label / identity and consent labels only',
      'M04 work dependency label / task routing disabled'
    ]),
    screenRoles: Object.freeze({
      'M03-S01': 'Graph canvas uses synthetic domain labels and no calculated score',
      'M03-S02': 'Score drawer explains domain basis as source metadata only',
      'M03-S03': 'Timeline shows readiness state labels, not patient history',
      'M03-S04': 'Stop/warning panel displays blocked-action labels only',
      'M03-S05': 'Dependency view connects M07, M08, M04, M11, M13, M16, M17, and M19'
    })
  }),
  M08: Object.freeze({
    moduleId: 'M08',
    phaseId: 'front_desk_readiness',
    phaseLabel: 'Front desk',
    roleLabel: 'check-in, identity, consent, and eligibility readiness',
    shortLabel: 'Front desk',
    navLabel: 'FrontDesk',
    routeSource: frontDeskRuntimeRoutes,
    title: 'Front desk readiness board',
    subtitle:
      'Review synthetic check-in pressure, identity/consent labels, eligibility exception labels, and financial-script readiness without verifying identity or counsel.',
    safeNote:
      'Synthetic review mode: identity verification, eligibility decisions, financial counseling, patient communications, audit persistence, APIs, writeback, and product behavior remain disabled.',
    primaryMetric: 'check-in readiness',
    moduleStatus: 'front-desk exception labels only',
    actionTitle: 'Disabled front-desk actions',
    disabledActionLabels: Object.freeze([
      'verify identity disabled',
      'finalize consent disabled',
      'resolve eligibility disabled',
      'send message disabled',
      'complete check-in disabled',
      'write audit note disabled'
    ]),
    surfaceRows: Object.freeze([
      'identity readiness label / human verification required',
      'consent readiness label / source evidence pending',
      'eligibility exception label / no payer call',
      'check-in queue label / local selection only'
    ]),
    screenRoles: Object.freeze({
      'M08-S01': 'Cockpit prioritizes synthetic front-desk exceptions',
      'M08-S02': 'Identity panel shows verification steps as disabled review labels',
      'M08-S03': 'Eligibility drawer shows exception labels without payer decisioning',
      'M08-S04': 'Financial script assistant shows draft-only safe language boundaries',
      'M08-S05': 'Check-in queue shows owner and readiness labels without completion'
    })
  }),
  M11: Object.freeze({
    moduleId: 'M11',
    phaseId: 'revenue_readiness',
    phaseLabel: 'Revenue readiness',
    roleLabel: 'estimate, responsibility, assistance, and denial-prevention context',
    shortLabel: 'Revenue',
    navLabel: 'RevCycle',
    routeSource: revCycleRuntimeRoutes,
    title: 'Revenue readiness workbench',
    subtitle:
      'Review synthetic eligibility, estimate/GFE, responsibility, payment-plan, and financial-assistance labels as readiness context only.',
    safeNote:
      'Synthetic review mode: eligibility checks, estimates, GFEs, payments, payment plans, financial assistance routing, payer notice decisions, charges, claims, collections pressure, denial of care, APIs, audit, writeback, and product behavior remain disabled.',
    primaryMetric: 'revenue blockers',
    moduleStatus: 'draft revenue context only',
    actionTitle: 'Disabled revenue actions',
    disabledActionLabels: Object.freeze([
      'run eligibility disabled',
      'generate estimate disabled',
      'collect payment disabled',
      'create payment plan disabled',
      'route assistance disabled',
      'finalize charge disabled'
    ]),
    surfaceRows: Object.freeze([
      'eligibility label / no payer call',
      'estimate readiness label / draft only',
      'responsibility label / no collection action',
      'assistance routing label / human review required'
    ]),
    screenRoles: Object.freeze({
      'M11-S01': 'Revenue board groups synthetic revenue blockers by owner',
      'M11-S02': 'Estimate workbench shows GFE readiness labels without calculation',
      'M11-S03': 'Responsibility panel shows review labels without collections pressure',
      'M11-S04': 'Payment-plan assistant remains disabled and draft-only',
      'M11-S05': 'Assistance router shows routing labels without sending or approving'
    })
  }),
  M13: Object.freeze({
    moduleId: 'M13',
    phaseId: 'quality_readiness',
    phaseLabel: 'Quality readiness',
    roleLabel: 'care-gap, measure, exclusion, and trend context',
    shortLabel: 'Quality',
    navLabel: 'QualityGuard',
    routeSource: qualityGuardRuntimeRoutes,
    title: 'Quality readiness review',
    subtitle:
      'Surface synthetic care-gap readiness, measure context labels, exclusion-review placeholders, and trend scaffolding without quality determination.',
    safeNote:
      'Synthetic review mode: measure evaluation, care-gap classification or closure, exclusions, declinations, quality tasks, quality reports, outreach, clinical appropriateness, APIs, audit, writeback, and product behavior remain disabled.',
    primaryMetric: 'quality review labels',
    moduleStatus: 'measure context labels only',
    actionTitle: 'Disabled quality actions',
    disabledActionLabels: Object.freeze([
      'classify gap disabled',
      'close gap disabled',
      'record exclusion disabled',
      'send outreach disabled',
      'publish measure disabled',
      'export report disabled'
    ]),
    surfaceRows: Object.freeze([
      'care-gap readiness label / no closure',
      'measure context label / no evaluation',
      'exclusion review label / no recording',
      'trend label / source metadata only'
    ]),
    screenRoles: Object.freeze({
      'M13-S01': 'Registry groups synthetic quality readiness labels',
      'M13-S02': 'Care-gap workbench shows review labels without classifying',
      'M13-S03': 'Measure studio shows draft configuration boundaries only',
      'M13-S04': 'Exclusion panel requires human review and records nothing',
      'M13-S05': 'Outcome explorer shows trend scaffolding without calculation'
    })
  }),
  M19: Object.freeze({
    moduleId: 'M19',
    phaseId: 'command_center_rollup',
    phaseLabel: 'Command center',
    roleLabel: 'flow, staffing, bottleneck, and readiness exception rollup',
    shortLabel: 'Command',
    navLabel: 'Command Center',
    routeSource: commandCenterRuntimeRoutes,
    title: 'Clinic-day command rollup',
    subtitle:
      'Bring synthetic readiness, front-desk, revenue, quality, rooming, and NP-review labels into one operational view for the clinic day.',
    safeNote:
      'Synthetic review mode: delay prediction, optimization, flow sequence changes, staffing updates, autopilot recommendations, APIs, events, workflow routing, audit persistence, writeback, and product behavior remain disabled.',
    primaryMetric: 'flow exceptions',
    moduleStatus: 'rollup labels only',
    actionTitle: 'Disabled command actions',
    disabledActionLabels: Object.freeze([
      'approve intervention disabled',
      'change sequence disabled',
      'publish update disabled',
      'run optimizer disabled',
      'route workflow disabled',
      'save audit note disabled'
    ]),
    surfaceRows: Object.freeze([
      'flow pressure label / no sequence change',
      'staffing load label / no assignment',
      'bottleneck label / no root-cause calculation',
      'autopilot label / recommendation execution disabled'
    ]),
    screenRoles: Object.freeze({
      'M19-S01': 'Flow command center summarizes clinic-day labels',
      'M19-S02': 'Sequence optimizer shows disabled future decision review',
      'M19-S03': 'Staff load map shows role pressure labels only',
      'M19-S04': 'Bottleneck card shows source metadata without calculation',
      'M19-S05': 'Autopilot queue remains disabled and human-review-only'
    })
  })
});

function buildRoutesForModule(config, routeOffset) {
  return config.routeSource.map((route, index) =>
    Object.freeze({
      moduleId: config.moduleId,
      screenId: route.screenId,
      route: route.route,
      title: route.screenName,
      phaseId: config.phaseId,
      phaseLabel: config.phaseLabel,
      sequence: routeOffset + index + 1,
      primaryContextLabel: config.screenRoles[route.screenId] ?? config.roleLabel
    })
  );
}

const clinicDayModuleOrder = Object.freeze(['M03', 'M07', 'M08', 'M11', 'M13', 'M16', 'M17', 'M19']);
const m03Routes = buildRoutesForModule(moduleConfigs.M03, 0);
const m08Routes = buildRoutesForModule(moduleConfigs.M08, 10);
const m11Routes = buildRoutesForModule(moduleConfigs.M11, 15);
const m13Routes = buildRoutesForModule(moduleConfigs.M13, 20);
const m19Routes = buildRoutesForModule(moduleConfigs.M19, 35);

const m07Routes = m07M16M17SyntheticClinicWorkflowRoutes
  .filter((route) => route.moduleId === 'M07')
  .map((route, index) => Object.freeze({ ...route, phaseId: 'previsit_preparation', phaseLabel: 'PreVisit prep', sequence: 5 + index + 1 }));

const m16Routes = m07M16M17SyntheticClinicWorkflowRoutes
  .filter((route) => route.moduleId === 'M16')
  .map((route, index) => Object.freeze({ ...route, phaseId: 'rooming_review', phaseLabel: 'Rooming', sequence: 25 + index + 1 }));

const m17Routes = m07M16M17SyntheticClinicWorkflowRoutes
  .filter((route) => route.moduleId === 'M17')
  .map((route, index) => Object.freeze({ ...route, phaseId: 'np_review', phaseLabel: 'NP review', sequence: 30 + index + 1 }));

export const syntheticClinicDayWorkflowRoutes = Object.freeze([
  ...m03Routes,
  ...m07Routes,
  ...m08Routes,
  ...m11Routes,
  ...m13Routes,
  ...m16Routes,
  ...m17Routes,
  ...m19Routes
].sort((left, right) => left.sequence - right.sequence));

export const syntheticClinicDayModules = Object.freeze(
  clinicDayModuleOrder.map((moduleId) => {
    if (moduleId === 'M07') {
      return Object.freeze({
        moduleId,
        phaseId: 'previsit_preparation',
        phaseLabel: 'PreVisit prep',
        roleLabel: 'staff prep, readiness lock, huddle, and draft handoff',
        routeCount: 5,
        route: '/app/m07/pre-visit-command-center'
      });
    }
    if (moduleId === 'M16') {
      return Object.freeze({
        moduleId,
        phaseId: 'rooming_review',
        phaseLabel: 'Rooming',
        roleLabel: 'rooming context without completion',
        routeCount: 5,
        route: '/app/m16/ma-rooming-cockpit'
      });
    }
    if (moduleId === 'M17') {
      return Object.freeze({
        moduleId,
        phaseId: 'np_review',
        phaseLabel: 'NP review',
        roleLabel: 'source-linked context without decision support',
        routeCount: 5,
        route: '/app/m17/np-decision-cockpit'
      });
    }
    const config = moduleConfigs[moduleId];
    return Object.freeze({
      moduleId,
      phaseId: config.phaseId,
      phaseLabel: config.phaseLabel,
      roleLabel: config.roleLabel,
      routeCount: 5,
      route: config.routeSource[0]?.route
    });
  })
);

export const syntheticClinicDayScenario = Object.freeze({
  scenarioId: 'synthetic-clinic-day-readiness-expansion',
  specGapId: 'SPEC_GAP-0959',
  siteLabel: 'Reference Site 01',
  dayLabel: 'Tomorrow clinic day',
  sourceScenarioId: m07SyntheticPreVisitScenario.scenarioId,
  visitRows: m07SyntheticPreVisitScenario.visits.map((visit, index) =>
    Object.freeze({
      visitKey: visit.visitKey,
      visitLabel: visit.visitLabel,
      visitTypeLabel: visit.visitTypeLabel,
      ownerLabel: visit.ownerLabel,
      readinessLabel: visit.readinessLabel,
      sequenceLabel: `clinic-day-row-${index + 1}`,
      dueWindowLabel: index === 0 ? 'first wave' : index === 1 ? 'mid-morning' : index === 2 ? 'midday' : 'afternoon',
      blockerLabel: index === 0 ? 'dependency review open' : index === 1 ? 'front-desk readiness review' : index === 2 ? 'revenue readiness review' : 'quality readiness review',
      auditRef: 'not_persisted'
    })
  ),
  modules: syntheticClinicDayModules,
  routes: syntheticClinicDayWorkflowRoutes,
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/generated/spec-index.md',
    'docs/design-handoff/route-map.md',
    'docs/design-handoff/screen-inventory.md',
    'apps/web/src/m07-m16-m17-synthetic-clinic-workflow.mjs',
    'apps/web/src/synthetic-clinic-day-readiness.mjs'
  ]),
  safety: syntheticClinicDaySafety,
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

const forbiddenKeys = Object.freeze([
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
  return Object.freeze(forbiddenKeys.filter((substring) => serialized.includes(substring.toLowerCase())));
}

export function getSyntheticClinicDayModule(moduleId) {
  return moduleConfigs[moduleId];
}

export function getSyntheticClinicDayRoute(screenId) {
  return syntheticClinicDayWorkflowRoutes.find((route) => route.screenId === screenId);
}

export function getSyntheticClinicDayModuleRoutes(moduleId) {
  return Object.freeze(syntheticClinicDayWorkflowRoutes.filter((route) => route.moduleId === moduleId));
}

export function buildSyntheticClinicDayReadinessReport() {
  return Object.freeze({
    scenarioId: syntheticClinicDayScenario.scenarioId,
    specGapId: syntheticClinicDayScenario.specGapId,
    moduleCount: syntheticClinicDayModules.length,
    routeCount: syntheticClinicDayWorkflowRoutes.length,
    expansionModuleCount: Object.keys(moduleConfigs).length,
    expansionRouteCount: m03Routes.length + m08Routes.length + m11Routes.length + m13Routes.length + m19Routes.length,
    existingWorkflowRouteCount: m07M16M17SyntheticClinicWorkflow.routeCount,
    visitCount: syntheticClinicDayScenario.visitRows.length,
    m03RouteCount: getSyntheticClinicDayModuleRoutes('M03').length,
    m08RouteCount: getSyntheticClinicDayModuleRoutes('M08').length,
    m11RouteCount: getSyntheticClinicDayModuleRoutes('M11').length,
    m13RouteCount: getSyntheticClinicDayModuleRoutes('M13').length,
    m19RouteCount: getSyntheticClinicDayModuleRoutes('M19').length,
    forbiddenMatches: forbiddenMatchesFor(syntheticClinicDayScenario),
    productBehaviorImplemented: syntheticClinicDaySafety.productBehaviorImplemented,
    callsApi: syntheticClinicDaySafety.callsApi,
    performsAuthorization: syntheticClinicDaySafety.performsAuthorization,
    enforcesRbac: syntheticClinicDaySafety.enforcesRbac,
    createsAuditRecords: syntheticClinicDaySafety.createsAuditRecords,
    persistsAuditRecords: syntheticClinicDaySafety.persistsAuditRecords,
    performsDatabaseAccess: syntheticClinicDaySafety.performsDatabaseAccess,
    emitsEvents: syntheticClinicDaySafety.emitsEvents,
    performsWorkflowRouting: syntheticClinicDaySafety.performsWorkflowRouting,
    performsWriteback: syntheticClinicDaySafety.performsWriteback,
    sendsPatientCommunications: syntheticClinicDaySafety.sendsPatientCommunications,
    performsClinicalDecisioning: syntheticClinicDaySafety.performsClinicalDecisioning,
    performsBillingCodingOrClaimActions: syntheticClinicDaySafety.performsBillingCodingOrClaimActions,
    performsInfectionControlDecisioning: syntheticClinicDaySafety.performsInfectionControlDecisioning,
    performsAiBehavior: syntheticClinicDaySafety.performsAiBehavior
  });
}

export function validateSyntheticClinicDayReadiness() {
  const report = buildSyntheticClinicDayReadinessReport();
  const errors = [];

  if (report.moduleCount !== 8) errors.push('Clinic-day readiness workflow must cover eight modules');
  if (report.routeCount !== 40) errors.push('Clinic-day readiness workflow must cover forty source-backed routes');
  if (report.expansionModuleCount !== 5) errors.push('Clinic-day expansion must add five module surfaces');
  if (report.expansionRouteCount !== 25) errors.push('Clinic-day expansion must add twenty-five routes');
  if (report.existingWorkflowRouteCount !== 15) errors.push('Clinic-day expansion must preserve the existing fifteen-route workflow');
  if (report.visitCount !== 4) errors.push('Clinic-day readiness scenario must reuse four synthetic visit labels');
  if (report.m03RouteCount !== 5 || report.m08RouteCount !== 5 || report.m11RouteCount !== 5 || report.m13RouteCount !== 5 || report.m19RouteCount !== 5) {
    errors.push('Each added clinic-day module must expose five source-backed routes');
  }
  if (report.forbiddenMatches.length !== 0) errors.push(`Clinic-day readiness scenario includes forbidden labels: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(syntheticClinicDaySafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'clinicDayReadinessImplemented' ||
      key === 'browserVisibleProductSurface' ||
      key === 'designFigmaReady' ||
      key === 'routeToRouteContextImplemented'
    ) {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return Object.freeze({ ok: errors.length === 0, errors: Object.freeze(errors), report });
}
