import {
  buildM07M16M17SyntheticHandoffBridgeReport,
  m07M16M17SyntheticHandoffBridge,
  m07SyntheticPreVisitHandoffPreview,
  validateM07M16M17SyntheticHandoffBridge
} from './m07-synthetic-previsit-slice.mjs';
import {
  buildM07M16M17SyntheticClinicWorkflowReport,
  getM07M16M17SyntheticClinicWorkflowPhaseRoutes,
  getM07M16M17SyntheticClinicWorkflowRoute,
  validateM07M16M17SyntheticClinicWorkflow
} from './m07-m16-m17-synthetic-clinic-workflow.mjs';
import {
  buildM17SyntheticNpCockpitReadOnlyReport,
  getM17SyntheticNpCockpitScreen,
  m17SyntheticNpCockpitReadOnlyWorkbench,
  validateM17SyntheticNpCockpitReadOnlyWorkbench
} from './m16-m17-synthetic-workflows.mjs';
import {
  getNpCockpitRouteShell,
  getNpCockpitRouteShellBySlug,
  getNpCockpitScreenShell,
  getNpCockpitShellsForState,
  npCockpitRuntimeRoutes,
  npCockpitScreenShells,
  npCockpitShellCatalog,
  npCockpitShellSafety,
  npCockpitStateKeys,
  npCockpitStaticBoundary,
  renderNpCockpitShell,
  validateNpCockpitShellCatalog
} from './np-cockpit-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M17',
  label: 'NP Cockpit',
  expectedRoutes: Object.freeze([
    '/app/m17/np-decision-cockpit',
    '/app/m17/clinical-agenda-panel',
    '/app/m17/decision-required-list',
    '/app/m17/source-linked-handoff-viewer',
    '/app/m17/supervision-review-queue'
  ]),
  expectedOperations: Object.freeze(['getApiV61M17Health', 'postApiV61M17ActionsValidate', 'postApiV61M17ActionsApprove']),
  expectedEventNames: Object.freeze([
    'np.cockpit.opened',
    'decision.prompt.acknowledged',
    'chartreview.required',
    'chartreview.completed',
    'encounter.support.completed'
  ]),
  expectedDbObjects: Object.freeze(['aura.m17_np_decision_view', 'aura.m17_chart_review_case', 'aura.m17_decision_trace']),
  expectedTestRefs: Object.freeze(['M17_ui_core_behavior', 'M17_event_contract_core_behavior']),
  expectedBacklogIds: Object.freeze(['M17-E1', 'M17-E5']),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    'performsNpDecisionSupport',
    'acknowledgesDecisionPrompts',
    'completesEncounterSupport',
    'routesSupervisionReviews',
    'completesChartReviews',
    'performsMedicalDirectorReview'
  ]),
  getRouteShell: getNpCockpitRouteShell,
  getRouteShellBySlug: getNpCockpitRouteShellBySlug,
  getScreenShell: getNpCockpitScreenShell,
  getShellsForState: getNpCockpitShellsForState,
  renderShell: renderNpCockpitShell,
  runtimeRoutes: npCockpitRuntimeRoutes,
  safety: npCockpitShellSafety,
  screenShells: npCockpitScreenShells,
  shellCatalog: npCockpitShellCatalog,
  stateKeys: npCockpitStateKeys,
  staticBoundary: npCockpitStaticBoundary,
  validateShellCatalog: validateNpCockpitShellCatalog
});

const sourceLinkedHandoff = getNpCockpitScreenShell('M17-S04');
if (!sourceLinkedHandoff) throw new Error('M17-S04 source-linked handoff viewer should remain source-backed');

const bridgeReport = buildM07M16M17SyntheticHandoffBridgeReport();
if (bridgeReport.sourceScreenCount !== 3) throw new Error('M07/M16/M17 handoff bridge must lock exactly three source screens');
if (bridgeReport.visitSummaryCount !== 4) throw new Error('M07/M16/M17 handoff bridge must reuse four synthetic visit summaries');
if (bridgeReport.productBehaviorImplemented !== false) throw new Error('M07/M16/M17 handoff bridge must not implement product behavior');
if (bridgeReport.performsClinicalDecisioning !== false) throw new Error('M07/M16/M17 handoff bridge must not perform clinical decisioning');
if (bridgeReport.performsBillingCodingOrClaimActions !== false) throw new Error('M07/M16/M17 handoff bridge must not perform billing or coding behavior');
if (bridgeReport.performsWorkflowRouting !== false) throw new Error('M07/M16/M17 handoff bridge must not route workflow');
if (bridgeReport.performsWriteback !== false) throw new Error('M07/M16/M17 handoff bridge must not write back');
if (bridgeReport.forbiddenMatches.length !== 0) throw new Error(`M07/M16/M17 handoff bridge includes forbidden labels: ${bridgeReport.forbiddenMatches.join(', ')}`);
if (!m07M16M17SyntheticHandoffBridge.sourceScreens.some((screen) => screen.screenId === 'M17-S04' && screen.route === '/app/m17/source-linked-handoff-viewer')) {
  throw new Error('M17-S04 must be the only NP Cockpit bridge screen');
}
if (m07SyntheticPreVisitHandoffPreview.forbiddenRuntimeActions.includes('finalize handoff disabled') !== true) {
  throw new Error('Synthetic handoff bridge must keep finalization disabled');
}
if (validateM07M16M17SyntheticHandoffBridge().ok !== true) {
  throw new Error('Synthetic handoff bridge validation must pass');
}

if (m17SyntheticNpCockpitReadOnlyWorkbench.screens.length !== 5) {
  throw new Error('M17 read-only NP Cockpit workbench must cover five screens');
}
if (getM17SyntheticNpCockpitScreen('M17-S01')?.route !== '/app/m17/np-decision-cockpit') {
  throw new Error('M17-S01 read-only cockpit route should remain source-backed');
}
if (getM17SyntheticNpCockpitScreen('UNKNOWN') !== undefined) {
  throw new Error('Unknown M17 synthetic cockpit screens must not be inferred');
}

const cockpitReport = buildM17SyntheticNpCockpitReadOnlyReport();
if (cockpitReport.workbenchId !== 'm17-readonly-np-cockpit-workbench') throw new Error('M17 workbench ID mismatch');
if (cockpitReport.screenCount !== 5) throw new Error('M17 workbench must cover five screens');
if (cockpitReport.visitRowCount !== 4) throw new Error('M17 workbench must reuse four synthetic visit rows');
if (cockpitReport.cockpitSectionCount !== 4) throw new Error('M17 workbench must include four cockpit sections');
if (cockpitReport.disabledActionCount !== 10) throw new Error('M17 workbench disabled action count mismatch');
if (cockpitReport.forbiddenMatches.length !== 0) throw new Error(`M17 workbench includes forbidden labels: ${cockpitReport.forbiddenMatches.join(', ')}`);
if (cockpitReport.performsNpDecisionSupport !== false) throw new Error('M17 workbench must not perform NP decision support');
if (cockpitReport.acknowledgesDecisionPrompts !== false) throw new Error('M17 workbench must not acknowledge prompts');
if (cockpitReport.completesEncounterSupport !== false) throw new Error('M17 workbench must not complete encounter support');
if (cockpitReport.routesSupervisionReviews !== false) throw new Error('M17 workbench must not route supervision reviews');
if (cockpitReport.completesChartReviews !== false) throw new Error('M17 workbench must not complete chart reviews');
if (cockpitReport.performsMedicalDirectorReview !== false) throw new Error('M17 workbench must not perform medical director review');
if (validateM17SyntheticNpCockpitReadOnlyWorkbench().ok !== true) {
  throw new Error('M17 read-only NP Cockpit workbench validation must pass');
}

const clinicWorkflowReport = buildM07M16M17SyntheticClinicWorkflowReport();
if (clinicWorkflowReport.routeCount !== 15) throw new Error('End-to-end synthetic workflow must cover fifteen routes');
if (clinicWorkflowReport.m17RouteCount !== 5) throw new Error('End-to-end synthetic workflow must cover five M17 routes');
if (clinicWorkflowReport.designFigmaReady !== true) throw new Error('End-to-end synthetic workflow must be design/Figma-ready');
if (clinicWorkflowReport.workflowContinuityImplemented !== true) throw new Error('End-to-end synthetic workflow must expose route continuity');
if (clinicWorkflowReport.localSelectionRoutesWorkflow !== false) throw new Error('End-to-end synthetic workflow must not route workflow');
if (clinicWorkflowReport.performsClinicalDecisioning !== false) throw new Error('End-to-end synthetic workflow must not perform clinical decisioning');
if (clinicWorkflowReport.performsBillingCodingOrClaimActions !== false) throw new Error('End-to-end synthetic workflow must not perform billing/coding behavior');
if (clinicWorkflowReport.productBehaviorImplemented !== false) throw new Error('End-to-end synthetic workflow must not claim product behavior');
if (clinicWorkflowReport.forbiddenMatches.length !== 0) throw new Error(`End-to-end synthetic workflow includes forbidden labels: ${clinicWorkflowReport.forbiddenMatches.join(', ')}`);
if (getM07M16M17SyntheticClinicWorkflowRoute('M17-S01')?.route !== '/app/m17/np-decision-cockpit') {
  throw new Error('M17-S01 must remain in the end-to-end workflow route map');
}
if (getM07M16M17SyntheticClinicWorkflowPhaseRoutes('np_review').length !== 5) {
  throw new Error('NP review phase must expose five source-backed routes');
}
if (validateM07M16M17SyntheticClinicWorkflow().ok !== true) {
  throw new Error('End-to-end synthetic workflow validation must pass');
}
