import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const repoRoot = new URL('../../../../', import.meta.url);
const webRoot = new URL('../../', import.meta.url);

function readRepo(path) {
  return readFileSync(new URL(path, repoRoot), 'utf8');
}

function readWeb(path) {
  return readFileSync(new URL(path, webRoot), 'utf8');
}

function existsRepo(path) {
  return existsSync(new URL(path, repoRoot));
}

function existsWeb(path) {
  return existsSync(new URL(path, webRoot));
}

const expectedModules = Array.from({ length: 36 }, (_, index) => `M${String(index).padStart(2, '0')}`);

const productSurfaceByModule = {
  M00: 'app/m00-admin-studio-product-client.js',
  M01: 'app/m01-trust-product-client.js',
  M02: 'app/m02-flow-rtls-product-client.js',
  M03: 'app/m03-readiness-graph-vertical-slice-client.js',
  M04: 'app/m04-work-orchestration-client.js',
  M05: 'app/m05-panel-product-client.js',
  M06: 'app/m06-access-product-client.js',
  M07: 'app/m07-previsit-command-center-product-client.js',
  M08: 'app/m08-frontdesk-vertical-slice-client.js',
  M09: 'app/m09-records-product-client.js',
  M10: 'app/m10-medication-sentinel-product-client.js',
  M11: 'app/m11-revcycle-product-client.js',
  M12: 'app/m12-auth-product-client.js',
  M13: 'app/m13-qualityguard-product-client.js',
  M14: 'app/m14-infectionshield-product-client.js',
  M15: 'app/m15-careops-product-client.js',
  M16: 'app/m16-rooming-workbench-client.js',
  M17: 'app/m17-np-cockpit-client.js',
  M18: 'app/m18-patient-concierge-product-client.js',
  M19: 'app/m19-command-center-product-client.js',
  M20: 'app/m20-assetops-product-client.js',
  M21: 'app/m21-charge-integrity-product-client.js',
  M22: 'app/m22-intelligence-product-client.js',
  M23: 'app/m23-copilot-product-client.js',
  M24: 'app/m24-govern-product-client.js',
  M25: 'app/m25-integrate-product-client.js',
  M26: 'app/m26-data-product-client.js',
  M27: 'app/m27-virtual-care-product-client.js',
  M28: 'app/m28-rules-studio-product-client.js',
  M29: 'app/m29-excellence-product-client.js',
  M30: 'app/m30-playbook-product-client.js',
  M31: 'app/m31-specialty-pack-product-client.js',
  M32: 'app/m32-supervision-product-client.js',
  M33: 'app/m33-value-studio-product-client.js',
  M34: 'app/m34-developer-platform-product-client.js',
  M35: 'app/m35-security-ops-product-client.js'
};

const stateStoreByModule = {
  M00: 'src/state/useSyntheticAdminStudioStore.js',
  M01: 'src/state/useSyntheticTrustStore.js',
  M02: 'src/state/useSyntheticFlowRtlsStore.js',
  M03: 'src/state/useSyntheticReadinessGraphStore.js',
  M04: 'src/state/useSyntheticWorkQueueStore.js',
  M05: 'src/state/useSyntheticPanelStore.js',
  M06: 'src/state/useSyntheticAccessStore.js',
  M07: 'src/state/useSyntheticPreVisitStore.js',
  M08: 'src/state/useSyntheticFrontDeskStore.js',
  M09: 'src/state/useSyntheticRecordsStore.js',
  M10: 'src/state/useSyntheticMedicationSentinelStore.js',
  M11: 'src/state/useSyntheticRevCycleStore.js',
  M12: 'src/state/useSyntheticAuthStore.js',
  M13: 'src/state/useSyntheticQualityGuardStore.js',
  M14: 'src/state/useSyntheticInfectionShieldStore.js',
  M15: 'src/state/useSyntheticCareOpsStore.js',
  M16: 'src/state/useSyntheticRoomingStore.js',
  M17: 'src/state/useSyntheticNpCockpitStore.js',
  M18: 'src/state/useSyntheticPatientConciergeStore.js',
  M19: 'src/state/useSyntheticCommandCenterStore.js',
  M20: 'src/state/useSyntheticAssetOpsStore.js',
  M21: 'src/state/useSyntheticChargeIntegrityStore.js',
  M22: 'src/state/useSyntheticIntelligenceStore.js',
  M23: 'src/state/useSyntheticCopilotStore.js',
  M24: 'src/state/useSyntheticGovernStore.js',
  M25: 'src/state/useSyntheticIntegrateStore.js',
  M26: 'src/state/useSyntheticDataStore.js',
  M27: 'src/state/useSyntheticVirtualCareStore.js',
  M28: 'src/state/useSyntheticRulesStudioStore.js',
  M29: 'src/state/useSyntheticExcellenceStore.js',
  M30: 'src/state/useSyntheticPlaybookStore.js',
  M31: 'src/state/useSyntheticSpecialtyPackStore.js',
  M32: 'src/state/useSyntheticSupervisionStore.js',
  M33: 'src/state/useSyntheticValueStudioStore.js',
  M34: 'src/state/useSyntheticDeveloperPlatformStore.js',
  M35: 'src/state/useSyntheticSecurityOpsStore.js'
};

const routeMap = JSON.parse(readRepo('docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json'));
const screenCatalog = JSON.parse(readRepo('docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json'));
const componentRegistry = JSON.parse(readRepo('docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Component_Registry_v6_1.json'));
const moduleRegistry = JSON.parse(readRepo('docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json'));

assert.equal(routeMap.routes.length, 180, 'source route map must contain 180 planned frontend routes');
assert.equal(screenCatalog.screens.length, 180, 'source screen catalog must contain 180 planned screens');
assert.equal(componentRegistry.components.length, 14, 'source component registry must contain 14 planned component primitives');
assert.equal(Object.keys(moduleRegistry).length, 36, 'module registry must contain M00-M35');

const routesByModule = new Map();
const screensByModule = new Map();
for (const route of routeMap.routes) routesByModule.set(route.moduleId, [...(routesByModule.get(route.moduleId) ?? []), route]);
for (const screen of screenCatalog.screens) screensByModule.set(screen.moduleId, [...(screensByModule.get(screen.moduleId) ?? []), screen]);

const buildQueue = readRepo('docs/roadmap/BUILD_QUEUE.md');
const moduleMatrix = readRepo('docs/roadmap/MODULE_COMPLETION_MATRIX.md');
const routeFrameMap = readRepo('docs/design/figma/FIGMA_ROUTE_FRAME_MAP.csv');

for (const moduleId of expectedModules) {
  const lowerModuleId = moduleId.toLowerCase();
  assert.equal(routesByModule.get(moduleId)?.length, 5, `${moduleId} must have five source-backed routes`);
  assert.equal(screensByModule.get(moduleId)?.length, 5, `${moduleId} must have five source-backed screens`);
  assert(existsWeb(`app/app/${lowerModuleId}/[screenSlug]/page.js`), `${moduleId} missing dynamic module route page`);
  assert(existsWeb(productSurfaceByModule[moduleId]), `${moduleId} missing product-first client or vertical-slice client`);
  assert(existsWeb(stateStoreByModule[moduleId]), `${moduleId} missing synthetic state/fixture store`);
  assert(existsWeb(`src/product-ui/${lowerModuleId}-product-module-smoke.mjs`), `${moduleId} missing module smoke test`);
  assert(new RegExp(`\\|\\s*${moduleId}\\s+[^\\n]*\\| Done \\|`).test(buildQueue), `${moduleId} is not marked Done in BUILD_QUEUE`);
  assert(moduleMatrix.includes(`| ${moduleId} |`) && moduleMatrix.includes('Done |'), `${moduleId} is not represented as Done in module completion matrix`);

  const pageSource = readWeb(`app/app/${lowerModuleId}/[screenSlug]/page.js`);
  assert(!pageSource.includes('static-module-shell-view.js'), `${moduleId} dynamic route must not import the generic static shell directly`);

  for (const route of routesByModule.get(moduleId)) {
    assert(routeFrameMap.includes(route.route), `Figma route frame map missing ${route.route}`);
  }
}

for (const requiredDesignArtifact of [
  'docs/design/figma/FIGMA_DESIGN_BRIEF.md',
  'docs/design/figma/FIGMA_SCREEN_INVENTORY.md',
  'docs/design/figma/FIGMA_COMPONENT_INVENTORY.md',
  'docs/design/figma/FIGMA_WORKFLOW_MAP.md',
  'docs/design/figma/FIGMA_DESIGN_TOKENS.json',
  'docs/design/figma/FIGMA_COMPONENT_PROPS.json',
  'docs/design/figma/FIGMA_STATE_CATALOG.md',
  'docs/design/figma/FIGMA_DATA_DISPLAY_PATTERNS.md',
  'docs/design-handoff/figma-prompt.md',
  'docs/design-handoff/screen-inventory.md',
  'docs/design/FRONTEND_UI_UX_COMPLETENESS_AUDIT.md'
]) {
  assert(existsRepo(requiredDesignArtifact), `missing design/frontend audit artifact ${requiredDesignArtifact}`);
}

const productRuntimeSurface = [
  ...Object.values(productSurfaceByModule).map((path) => readWeb(path)),
  ...Object.values(stateStoreByModule).map((path) => readWeb(path)),
  readWeb('app/design-ui-kit-client.js')
].join('\n');

const scannedFrontendSurface = [
  productRuntimeSurface,
  readRepo('docs/design/FRONTEND_UI_UX_COMPLETENESS_AUDIT.md')
].join('\n');

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'indexedDB']) {
  assert(!scannedFrontendSurface.includes(forbiddenRuntime), `planned frontend UI/UX surface contains forbidden runtime marker ${forbiddenRuntime}`);
}

for (const forbiddenText of ['real PHI', 'live API enabled', 'claim submitted', 'AI recommendation ready', 'final diagnosis']) {
  assert(!productRuntimeSurface.includes(forbiddenText), `planned frontend UI/UX product source contains unsafe completion text ${forbiddenText}`);
}

const audit = readRepo('docs/design/FRONTEND_UI_UX_COMPLETENESS_AUDIT.md');
for (const marker of [
  '180 source-backed frontend routes',
  '36 module product clients or vertical-slice clients',
  'No missing planned source-backed screens',
  'Remaining frontend work',
  'not production runtime-backed UI'
]) {
  assert(audit.includes(marker), `frontend UI/UX audit missing marker: ${marker}`);
}

console.log('AURA frontend UI/UX completeness audit smoke checks passed');
