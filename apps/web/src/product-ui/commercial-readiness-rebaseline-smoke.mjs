import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { DesignUiKitClient } from '../../app/design-ui-kit-client.js';

const repoRoot = new URL('../../../../', import.meta.url);
const appRoot = new URL('../../', import.meta.url);

function readRepo(path) {
  return readFileSync(new URL(path, repoRoot), 'utf8');
}

function readApp(path) {
  return readFileSync(new URL(path, appRoot), 'utf8');
}

function existsRepo(path) {
  return existsSync(new URL(path, repoRoot));
}

function existsApp(path) {
  return existsSync(new URL(path, appRoot));
}

const expectedModules = Array.from({ length: 36 }, (_, index) => `M${String(index).padStart(2, '0')}`);
const routes = JSON.parse(readRepo('docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json')).routes;

const clientPathByModule = {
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

const storePathByModule = {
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

const queue = readRepo('docs/roadmap/BUILD_QUEUE.md');
assert(queue.includes('Commercial readiness lane'));
for (const moduleId of expectedModules) {
  assert(queue.includes(`| ${moduleId} `), `BUILD_QUEUE.md missing ${moduleId}`);
}

for (const line of queue.split('\n').filter((candidate) => candidate.includes('| Done |'))) {
  const moduleId = line.match(/\| (M\d{2}) /)?.[1];
  if (!moduleId) {
    continue;
  }
  assert(existsApp(clientPathByModule[moduleId]), `${moduleId} Done without product client evidence`);
  assert(existsApp(storePathByModule[moduleId]), `${moduleId} Done without synthetic store/fixture evidence`);
  assert(existsApp(`src/product-ui/${moduleId.toLowerCase()}-product-module-smoke.mjs`), `${moduleId} Done without product smoke evidence`);
}
assert(queue.includes('Synthetic product UI queue closure'));
assert(queue.includes('Level 3 design system and frontend hardening'));

const agents = readRepo('AGENTS.md');
const sourceOrderSection = agents.slice(agents.indexOf('## 1. Authoritative source-of-truth order'));
const sourceOrderMarkers = [
  '`AGENTS.md` in the current working tree',
  '`docs/roadmap/AURA_CLINICOS_MASTER_BUILD_PLAN.md`',
  '`docs/roadmap/CURRENT_ACTIVE_BUILD.md`',
  '`docs/roadmap/BUILD_QUEUE.md`',
  '`docs/roadmap/REVIEW_GATE.md`',
  '`docs/roadmap/PRODUCT_UI_QUALITY_BAR.md`',
  '`docs/specs/v6_1/AURA_ClinicOS_v6_1_manifest.json`'
];
let lastIndex = -1;
for (const marker of sourceOrderMarkers) {
  const index = sourceOrderSection.indexOf(marker);
  assert(index > lastIndex, `Source-of-truth marker missing or out of order: ${marker}`);
  lastIndex = index;
}

const ledgerTop = readRepo('docs/generated/build-ledger.md').slice(0, 900);
assert(ledgerTop.includes('docs/roadmap/CURRENT_ACTIVE_BUILD.md'));
assert(ledgerTop.includes('docs/roadmap/BUILD_QUEUE.md'));
assert(ledgerTop.includes('docs/roadmap/REVIEW_GATE.md'));
assert(!ledgerTop.includes('Product UI Recovery Sprint — M07 AURA PreVisit Synthetic Product Vertical Slice'));

const matrix = readRepo('docs/roadmap/MODULE_COMPLETION_MATRIX.md');
for (const moduleId of expectedModules) {
  assert(matrix.includes(`| ${moduleId} |`), `MODULE_COMPLETION_MATRIX missing ${moduleId}`);
}

const figmaFiles = [
  'docs/design/figma/FIGMA_DESIGN_BRIEF.md',
  'docs/design/figma/FIGMA_SCREEN_INVENTORY.md',
  'docs/design/figma/FIGMA_COMPONENT_INVENTORY.md',
  'docs/design/figma/FIGMA_WORKFLOW_MAP.md',
  'docs/design/figma/FIGMA_DESIGN_TOKENS.json',
  'docs/design/figma/FIGMA_COMPONENT_PROPS.json',
  'docs/design/figma/FIGMA_ROUTE_FRAME_MAP.csv',
  'docs/design/figma/FIGMA_STATE_CATALOG.md',
  'docs/design/figma/FIGMA_DATA_DISPLAY_PATTERNS.md',
  'docs/design/figma/FIGMA_FRONTEND_GAP_LIST.md'
];
for (const file of figmaFiles) {
  assert(existsRepo(file), `Missing Figma handoff file: ${file}`);
}

JSON.parse(readRepo('docs/design/figma/FIGMA_DESIGN_TOKENS.json'));
const componentProps = JSON.parse(readRepo('docs/design/figma/FIGMA_COMPONENT_PROPS.json'));
for (const componentName of ['AuraAppShell', 'PatientVisitCard', 'TaskDrawer', 'HuddleIssueCard', 'HandoffPreviewPanel', 'CopilotSidecar', 'DataGrid']) {
  assert(readRepo('docs/design/figma/FIGMA_COMPONENT_INVENTORY.md').includes(componentName), `Component inventory missing ${componentName}`);
  assert(componentProps[componentName], `Component props missing ${componentName}`);
}

const routeFrameMap = readRepo('docs/design/figma/FIGMA_ROUTE_FRAME_MAP.csv');
for (const route of routes) {
  assert(routeFrameMap.includes(route.route), `Figma route frame map missing ${route.route}`);
}
assert(routeFrameMap.includes('/app/design/ui-kit'));

const activeProductSources = expectedModules
  .map((moduleId) => readApp(clientPathByModule[moduleId]))
  .join('\n');
const deprecatedDepthMarkers = ['data-m07' + '-depth-product-slice', 'm07' + '_depth_synthetic_vertical_slice'];
for (const forbiddenMarker of deprecatedDepthMarkers) {
  assert(!activeProductSources.includes(forbiddenMarker), `Non-M07 active product source includes deprecated marker ${forbiddenMarker}`);
}

const uiKitMarkup = renderToStaticMarkup(React.createElement(DesignUiKitClient));
for (const marker of [
  'data-design-ui-kit="true"',
  'AURA ClinicOS UI Kit',
  'Core product UI components',
  'Green ready',
  'Selected patient detail',
  'One-page NP handoff preview',
  'Disabled runtime buttons',
  'data-dev-trace-drawer="true"',
  'data-product-behavior-implemented="false"'
]) {
  assert(uiKitMarkup.includes(marker), `UI kit route missing marker: ${marker}`);
}

const currentActive = readRepo('docs/roadmap/CURRENT_ACTIVE_BUILD.md');
assert(
    currentActive.includes('Review / Synthetic Product UI Queue Closure') ||
    currentActive.includes('Review / Level 3 Design System And Frontend Hardening') ||
    currentActive.includes('Review / Level 3 Responsive Visual Matrix') ||
    currentActive.includes('Review / Level 3 Responsive Screenshot Review') ||
    currentActive.includes('Review / Level 3 Module-Family Visual QA') ||
    currentActive.includes('Review / Import-Only Synthetic Event + Workflow Runtime Foundation') ||
    currentActive.includes('Review / M07 DB Persistence Decision + M04 Dev Workflow Route') ||
    currentActive.includes('Review / M07 Synthetic DB Harness + Dev-Only Event Runtime') ||
    currentActive.includes('Review / M07 Dev Task-State Route + Browser Bridge + Adapter Skeleton') ||
    currentActive.includes('Review / M04 Workflow DB Harness + Synthetic Event Persistence and Correlation Decisions') ||
    currentActive.includes('Review / Runtime Transition Checkpoint 64') ||
    currentActive.includes('Review / Runtime Transition Checkpoint 69') ||
    currentActive.includes('Review / Runtime Transition Checkpoint 72') ||
    currentActive.includes('Review / Runtime Transition Checkpoints 73-76 + UI/UX Completeness Audit') ||
    currentActive.includes('Review / Runtime Transition Checkpoints 77-81') ||
	    currentActive.includes('Review / Runtime Transition Checkpoint 82') ||
	    currentActive.includes('Review / Runtime Transition Checkpoint 83') ||
	    currentActive.includes('Review / Runtime Transition Checkpoints 84-93') ||
	    currentActive.includes('Review / Production Readiness Checkpoints 94-108') ||
	    currentActive.includes('Review / Production Readiness Checkpoints 109-123') ||
	    currentActive.includes('Review / Production Readiness Checkpoints 124-138') ||
	    currentActive.includes('Review / Production Readiness Checkpoints 139-153') ||
	    currentActive.includes('Review / Production Readiness Checkpoints 154-163')
	  );
assert(
  currentActive.includes('Synthetic product UI queue closure and Level 3 non-runtime frontend hardening readiness') ||
    currentActive.includes('Level 3 non-runtime frontend hardening checkpoint') ||
    currentActive.includes('Level 3 representative responsive visual matrix checkpoint') ||
    currentActive.includes('Level 3 responsive screenshot review and Figma handoff refinement checkpoint') ||
    currentActive.includes('Level 3 module-family visual QA and route-navigation primitive extraction checkpoint') ||
    currentActive.includes('Import-only synthetic event foundation followed by import-only synthetic M04 workflow foundation') ||
    currentActive.includes('M07 database-backed synthetic task-state persistence decision packet and M04 dev-only synthetic workflow-state route exposure') ||
    currentActive.includes('M07 database-backed synthetic task-state persistence foundation and dev-only synthetic event runtime route exposure') ||
    currentActive.includes('M07 dev-only synthetic task-state route over the process-local database harness') ||
    currentActive.includes('M04 synthetic workflow/task database harness') ||
    currentActive.includes('import-only event-to-workflow correlation preview') ||
	    currentActive.includes('M07 synthetic task DB-backed review segment') ||
		    currentActive.includes('M04 synthetic workflow DB adapter preview segment') ||
		    currentActive.includes('explicit-start synthetic dev route pilots and event envelope persistence decisions') ||
			    currentActive.includes('event dead-letter, replay, event-workflow correlation, and workflow-worker activation decisions') ||
			    currentActive.includes('RBAC enforcement implementation decision') ||
			    currentActive.includes('audit persistence implementation decision') ||
			    currentActive.includes('auth/RBAC/audit and workflow-runtime readiness decisions') ||
			    currentActive.includes('Production Readiness Rebaseline') ||
			    currentActive.includes('Close items 94-108 as a combined decision/control package') ||
			    currentActive.includes('Production Readiness Runtime-Boundary Decisions') ||
			    currentActive.includes('Close items 109-123 as a combined decision/control package') ||
			    currentActive.includes('Production Readiness Workflow/Event/Integration Runtime-Boundary Decisions') ||
			    currentActive.includes('Close items 124-138 as a combined decision/control package') ||
			    currentActive.includes('Production Readiness Integration/Data Runtime-Boundary Decisions') ||
			    currentActive.includes('Close items 139-153 as a combined decision/control package') ||
			    currentActive.includes('Production Readiness AI/Healthcare Safety Runtime-Boundary Decisions') ||
			    currentActive.includes('Close items 154-163 as a combined decision/control package')
			);
assert(currentActive.includes('Forbidden runtime actions remain blocked') || currentActive.includes('Explicitly not active'));

const safetySurface = [
  readApp('app/design-ui-kit-client.js'),
  readRepo('docs/roadmap/COMMERCIAL_READINESS_MASTER_PLAN.md'),
  readRepo('docs/roadmap/COMMERCIAL_READINESS_CHECKLIST.md'),
  readRepo('docs/design/figma/FIGMA_DESIGN_BRIEF.md')
].join('\n');
for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'indexedDB']) {
  assert(!safetySurface.includes(forbiddenRuntime), `Rebaseline surface includes forbidden runtime marker ${forbiddenRuntime}`);
}

console.log('AURA commercial readiness rebaseline smoke checks passed');
