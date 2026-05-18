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

