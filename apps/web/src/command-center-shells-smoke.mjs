import {
  commandCenterRuntimeRoutes,
  commandCenterScreenShells,
  commandCenterShellCatalog,
  commandCenterShellSafety,
  commandCenterStateKeys,
  commandCenterStaticBoundary,
  getCommandCenterRouteShell,
  getCommandCenterRouteShellBySlug,
  getCommandCenterScreenShell,
  getCommandCenterShellsForState,
  renderCommandCenterShell,
  validateCommandCenterShellCatalog
} from './command-center-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M19',
  label: 'Command Center',
  expectedRoutes: Object.freeze([
    '/app/m19/flow-command-center',
    '/app/m19/dynamic-sequence-optimizer',
    '/app/m19/staff-load-map',
    '/app/m19/bottleneck-root-cause-card',
    '/app/m19/autopilot-recommendation-queue'
  ]),
  expectedOperations: Object.freeze(['getApiV61M19Health', 'postApiV61M19ActionsValidate', 'postApiV61M19ActionsApprove']),
  expectedEventNames: Object.freeze([
    'flow.snapshot.updated',
    'delay.predicted',
    'optimization.recommended',
    'intervention.approved',
    'flow.recovered'
  ]),
  expectedDbObjects: Object.freeze(['aura.m19_flow_snapshot', 'aura.m19_optimization_recommendation', 'aura.m19_staff_load']),
  expectedTestRefs: Object.freeze(['M19_ui_core_behavior', 'M19_event_contract_core_behavior']),
  expectedBacklogIds: Object.freeze(['M19-E1', 'M19-E5']),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    'predictsDelays',
    'recommendsOptimization',
    'approvesInterventions',
    'changesFlowSequences',
    'updatesStaffLoad',
    'runsAutopilotRecommendations'
  ]),
  getRouteShell: getCommandCenterRouteShell,
  getRouteShellBySlug: getCommandCenterRouteShellBySlug,
  getScreenShell: getCommandCenterScreenShell,
  getShellsForState: getCommandCenterShellsForState,
  renderShell: renderCommandCenterShell,
  runtimeRoutes: commandCenterRuntimeRoutes,
  safety: commandCenterShellSafety,
  screenShells: commandCenterScreenShells,
  shellCatalog: commandCenterShellCatalog,
  stateKeys: commandCenterStateKeys,
  staticBoundary: commandCenterStaticBoundary,
  validateShellCatalog: validateCommandCenterShellCatalog
});

