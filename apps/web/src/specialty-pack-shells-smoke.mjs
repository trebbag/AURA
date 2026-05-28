import {
  getSpecialtyPackRouteShell,
  getSpecialtyPackRouteShellBySlug,
  getSpecialtyPackScreenShell,
  getSpecialtyPackShellsForState,
  specialtyPackRuntimeRoutes,
  specialtyPackScreenShells,
  specialtyPackShellCatalog,
  specialtyPackShellSafety,
  specialtyPackStateKeys,
  specialtyPackStaticBoundary,
  renderSpecialtyPackShell,
  validateSpecialtyPackShellCatalog
} from './specialty-pack-shells.mjs';
import { runStaticModuleShellSmoke } from './static-module-shells-smoke-runner.mjs';

runStaticModuleShellSmoke({
  moduleId: 'M31',
  label: 'Specialty Pack',
  expectedRoutes: Object.freeze([
    "/app/m31/specialty-pack-catalog",
    "/app/m31/specialty-workflow-composer",
    "/app/m31/specialty-ui-pack-previewer",
    "/app/m31/specialty-metric-and-rcm-mapper",
    "/app/m31/specialty-deployment-simulator"
  ]),
  expectedOperations: Object.freeze([
    "getApiV61M31Health",
    "getApiV61M31Dashboard",
    "postApiV61M31Search"
  ]),
  expectedEventNames: Object.freeze([
    "m31.specialty_pack.changed",
    "m31.specialty_workflow.changed",
    "m31.specialty_rule_bundle.changed",
    "m31.specialty_fixture.changed",
    "m31.specialty_pack_version.changed"
  ]),
  expectedDbObjects: Object.freeze([
    "aura.m31_specialty_pack",
    "aura.m31_specialty_workflow",
    "aura.m31_specialty_rule_bundle"
  ]),
  expectedTestRefs: Object.freeze([
  ]),
  expectedBacklogIds: Object.freeze([
    "M31-E1",
    "M31-E2"
  ]),
  expectedRbacGrantCount: 0,
  expectedTestCount: 0,
  requiredSafetyFlags: Object.freeze([
    "installsSpecialtyPacks",
    "enablesSpecialtyPacks",
    "createsSpecialtyWorkflows",
    "executesSpecialtyFixtures",
    "activatesRuleBundles",
    "deploysSpecialtyPacks"
  ]),
  getRouteShell: getSpecialtyPackRouteShell,
  getRouteShellBySlug: getSpecialtyPackRouteShellBySlug,
  getScreenShell: getSpecialtyPackScreenShell,
  getShellsForState: getSpecialtyPackShellsForState,
  renderShell: renderSpecialtyPackShell,
  runtimeRoutes: specialtyPackRuntimeRoutes,
  safety: specialtyPackShellSafety,
  screenShells: specialtyPackScreenShells,
  shellCatalog: specialtyPackShellCatalog,
  stateKeys: specialtyPackStateKeys,
  staticBoundary: specialtyPackStaticBoundary,
  validateShellCatalog: validateSpecialtyPackShellCatalog
});
