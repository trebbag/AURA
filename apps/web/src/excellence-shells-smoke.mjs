import {
  getExcellenceRouteShell,
  getExcellenceRouteShellBySlug,
  getExcellenceScreenShell,
  getExcellenceShellsForState,
  excellenceRuntimeRoutes,
  excellenceScreenShells,
  excellenceShellCatalog,
  excellenceShellSafety,
  excellenceStateKeys,
  excellenceStaticBoundary,
  renderExcellenceShell,
  validateExcellenceShellCatalog
} from './excellence-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M29',
  label: 'Excellence',
  expectedRoutes: Object.freeze([
    "/app/m29/excellence-loop-board",
    "/app/m29/defect-log",
    "/app/m29/training-assignment-tracker",
    "/app/m29/root-cause-analysis-canvas",
    "/app/m29/improvement-experiment-tracker"
  ]),
  expectedOperations: Object.freeze([
    "getApiV61M29Health",
    "getApiV61M29Dashboard",
    "postApiV61M29Search"
  ]),
  expectedEventNames: Object.freeze([
    "defect.logged",
    "rootcause.assigned",
    "improvement.action.created",
    "training.assigned",
    "playbook.published"
  ]),
  expectedDbObjects: Object.freeze([
    "aura.m29_defect",
    "aura.m29_root_cause",
    "aura.m29_improvement_action"
  ]),
  expectedTestRefs: Object.freeze([
    "M29_unit_core_behavior",
    "M29_api_contract_core_behavior"
  ]),
  expectedBacklogIds: Object.freeze([
    "M29-E1",
    "M29-E2"
  ]),
  expectedRbacGrantCount: 19,
  expectedTestCount: 10,
  requiredSafetyFlags: Object.freeze([
    "createsDefects",
    "assignsRootCause",
    "createsImprovementActions",
    "assignsTraining",
    "publishesPlaybooks",
    "routesExcellenceWorkflows"
  ]),
  getRouteShell: getExcellenceRouteShell,
  getRouteShellBySlug: getExcellenceRouteShellBySlug,
  getScreenShell: getExcellenceScreenShell,
  getShellsForState: getExcellenceShellsForState,
  renderShell: renderExcellenceShell,
  runtimeRoutes: excellenceRuntimeRoutes,
  safety: excellenceShellSafety,
  screenShells: excellenceScreenShells,
  shellCatalog: excellenceShellCatalog,
  stateKeys: excellenceStateKeys,
  staticBoundary: excellenceStaticBoundary,
  validateShellCatalog: validateExcellenceShellCatalog
});
