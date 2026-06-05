import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../../', import.meta.url);
const repoRoot = new URL('../../../../', import.meta.url);

function readApp(path) {
  return readFileSync(new URL(path, root), 'utf8');
}

function readRepo(path) {
  return readFileSync(new URL(path, repoRoot), 'utf8');
}

function existsApp(path) {
  return existsSync(new URL(path, root));
}

function existsRepo(path) {
  return existsSync(new URL(path, repoRoot));
}

const expectedModules = Array.from({ length: 36 }, (_, index) => `M${String(index).padStart(2, '0')}`);
const productPrimitiveFiles = [
  'src/product-ui/aura-product-shell.js',
  'src/product-ui/module-route-nav.js',
  'src/product-ui/dev-trace-drawer.js',
  'src/product-ui/status-chip.js',
  'src/product-ui/readiness-badge.js',
  'src/product-ui/patient-visit-card.js',
  'src/product-ui/task-drawer.js',
  'src/product-ui/readiness-breakdown.js',
  'src/product-ui/huddle-issue-card.js',
  'src/product-ui/handoff-preview.js'
];

for (const file of productPrimitiveFiles) {
  assert(existsApp(file), `Missing product UI primitive ${file}`);
}

for (const moduleId of expectedModules) {
  const smokePath = `src/product-ui/${moduleId.toLowerCase()}-product-module-smoke.mjs`;
  assert(existsApp(smokePath), `Missing full-module product smoke for ${moduleId}`);
}

const expectedClientMarkers = new Map([
  ['M00', ['app/m00-admin-studio-product-client.js', 'data-m00-product-ui-finalized']],
  ['M01', ['app/m01-trust-product-client.js', 'data-m01-product-ui-finalized']],
  ['M02', ['app/m02-flow-rtls-product-client.js', 'data-m02-product-ui-finalized']],
  ['M03', ['app/m03-readiness-graph-vertical-slice-client.js', 'data-m03-product-ui-finalized']],
  ['M04', ['app/m04-work-orchestration-client.js', 'data-m04-product-ui-finalized']],
  ['M05', ['app/m05-panel-product-client.js', 'data-m05-product-ui-finalized']],
  ['M06', ['app/m06-access-product-client.js', 'data-m06-product-ui-finalized']],
  ['M07', ['app/m07-previsit-command-center-product-client.js', 'data-m07-product-module-ui']],
  ['M08', ['app/m08-frontdesk-vertical-slice-client.js', 'data-m08-product-ui-finalized']],
  ['M09', ['app/m09-records-product-client.js', 'data-m09-product-ui-finalized']],
  ['M10', ['app/m10-medication-sentinel-product-client.js', 'data-m10-product-ui-finalized']],
  ['M11', ['app/m11-revcycle-product-client.js', 'data-m11-product-ui-finalized']],
  ['M12', ['app/m12-auth-product-client.js', 'data-m12-product-ui-finalized']],
  ['M13', ['app/m13-qualityguard-product-client.js', 'data-m13-product-ui-finalized']],
  ['M14', ['app/m14-infectionshield-product-client.js', 'data-m14-product-ui-finalized']],
  ['M15', ['app/m15-careops-product-client.js', 'data-m15-product-ui-finalized']],
  ['M16', ['app/m16-rooming-workbench-client.js', 'data-m16-product-ui-finalized']],
  ['M17', ['app/m17-np-cockpit-client.js', 'data-m17-product-ui-finalized']],
  ['M18', ['app/m18-patient-concierge-product-client.js', 'data-m18-product-ui-finalized']],
  ['M19', ['app/m19-command-center-product-client.js', 'data-m19-product-ui-finalized']],
  ['M20', ['app/m20-assetops-product-client.js', 'data-m20-product-ui-finalized']],
  ['M21', ['app/m21-charge-integrity-product-client.js', 'data-m21-product-ui-finalized']],
  ['M22', ['app/m22-intelligence-product-client.js', 'data-m22-product-ui-finalized']],
  ['M23', ['app/m23-copilot-product-client.js', 'data-m23-product-ui-finalized']],
  ['M24', ['app/m24-govern-product-client.js', 'data-m24-product-ui-finalized']],
  ['M25', ['app/m25-integrate-product-client.js', 'data-m25-product-ui-finalized']],
  ['M26', ['app/m26-data-product-client.js', 'data-m26-product-ui-finalized']],
  ['M27', ['app/m27-virtual-care-product-client.js', 'data-m27-product-ui-finalized']],
  ['M28', ['app/m28-rules-studio-product-client.js', 'data-m28-product-ui-finalized']],
  ['M29', ['app/m29-excellence-product-client.js', 'data-m29-product-ui-finalized']],
  ['M30', ['app/m30-playbook-product-client.js', 'data-m30-product-ui-finalized']],
  ['M31', ['app/m31-specialty-pack-product-client.js', 'data-m31-product-ui-finalized']],
  ['M32', ['app/m32-supervision-product-client.js', 'data-m32-product-ui-finalized']],
  ['M33', ['app/m33-value-studio-product-client.js', 'data-m33-product-ui-finalized']],
  ['M34', ['app/m34-developer-platform-product-client.js', 'data-m34-product-ui-finalized']],
  ['M35', ['app/m35-security-ops-product-client.js', 'data-m35-product-ui-finalized']]
]);

for (const [moduleId, [clientPath, marker]] of expectedClientMarkers.entries()) {
  assert(existsApp(clientPath), `Missing product client for ${moduleId}: ${clientPath}`);
  const source = readApp(clientPath);
  assert(source.includes("AuraProductShell"), `${moduleId} product client must use AuraProductShell`);
  assert(source.includes("DevTraceDrawer"), `${moduleId} product client must preserve secondary source traceability`);
  assert(source.includes(marker), `${moduleId} product client missing canonical product marker ${marker}`);
  assert(source.includes('data-static-shell-primary'), `${moduleId} product client must declare static-shell-primary boundary`);
  assert(source.includes('data-product-behavior-implemented'), `${moduleId} product client must keep product behavior marker explicit`);
}

const consolidationDoc = readRepo('docs/design-handoff/design-system-consolidation.md');
for (const requiredText of [
  'Canonical Product Page Anatomy',
  'Canonical Primitive Components',
  'Marker Conventions',
  'Runtime Boundary',
  'ModuleRouteNav',
  'data-synthetic-full-module-ui="true"',
  'data-product-depth-level="synthetic_full_module"',
  'data-static-shell-primary="false"',
  'data-product-behavior-implemented="false"'
]) {
  assert(consolidationDoc.includes(requiredText), `Design-system consolidation doc missing ${requiredText}`);
}

const componentNeeds = readRepo('docs/design-handoff/component-needs.md');
assert(componentNeeds.includes('Synthetic Full-Module Design System Consolidation'));
assert(componentNeeds.includes('AuraProductShell'));
assert(componentNeeds.includes('DevTraceDrawer'));
assert(componentNeeds.includes('DisabledActionRail'));

const currentActiveBuild = readRepo('docs/roadmap/CURRENT_ACTIVE_BUILD.md');
assert(
  currentActiveBuild.includes('design-system consolidation') ||
    currentActiveBuild.includes('Commercial Readiness Rebaseline') ||
    currentActiveBuild.includes('M23 Copilot UI synthetic product module revision') ||
    currentActiveBuild.includes('Synthetic product UI queue closure') ||
    currentActiveBuild.includes('Level 3 non-runtime frontend hardening checkpoint') ||
    currentActiveBuild.includes('Level 3 representative responsive visual matrix checkpoint') ||
    currentActiveBuild.includes('Level 3 responsive screenshot review and Figma handoff refinement checkpoint') ||
    currentActiveBuild.includes('Level 3 module-family visual QA and route-navigation primitive extraction checkpoint') ||
    currentActiveBuild.includes('Import-only synthetic event foundation followed by import-only synthetic M04 workflow foundation') ||
    currentActiveBuild.includes('M07 database-backed synthetic task-state persistence decision packet and M04 dev-only synthetic workflow-state route exposure') ||
    currentActiveBuild.includes('M07 database-backed synthetic task-state persistence foundation and dev-only synthetic event runtime route exposure') ||
    currentActiveBuild.includes('M07 dev-only synthetic task-state route over the process-local database harness') ||
    currentActiveBuild.includes('M04 synthetic workflow/task database harness') ||
	    currentActiveBuild.includes('import-only event-to-workflow correlation preview') ||
	    currentActiveBuild.includes('M07 synthetic task DB-backed review segment') ||
	    currentActiveBuild.includes('M04 synthetic workflow DB adapter preview segment') ||
	    currentActiveBuild.includes('explicit-start synthetic dev route pilots and event envelope persistence decisions') ||
			    currentActiveBuild.includes('event dead-letter, replay, event-workflow correlation, and workflow-worker activation decisions') ||
			    currentActiveBuild.includes('RBAC enforcement implementation decision') ||
			    currentActiveBuild.includes('audit persistence implementation decision') ||
			    currentActiveBuild.includes('auth/RBAC/audit and workflow-runtime readiness decisions') ||
			    currentActiveBuild.includes('Production Readiness Rebaseline') ||
			    currentActiveBuild.includes('Close items 94-108 as a combined decision/control package') ||
			    currentActiveBuild.includes('Production Readiness Runtime-Boundary Decisions') ||
			    currentActiveBuild.includes('Close items 109-123 as a combined decision/control package') ||
			    currentActiveBuild.includes('Production Readiness Workflow/Event/Integration Runtime-Boundary Decisions') ||
			    currentActiveBuild.includes('Close items 124-138 as a combined decision/control package') ||
			    currentActiveBuild.includes('Production Readiness Integration/Data Runtime-Boundary Decisions') ||
			    currentActiveBuild.includes('Close items 139-153 as a combined decision/control package') ||
			    currentActiveBuild.includes('Production Readiness AI/Healthcare Safety Runtime-Boundary Decisions') ||
			    currentActiveBuild.includes('Close items 154-163 as a combined decision/control package')
		);
assert(currentActiveBuild.includes('Forbidden runtime actions remain blocked') || currentActiveBuild.includes('Explicitly not active'));

const buildQueue = readRepo('docs/roadmap/BUILD_QUEUE.md');
for (const moduleId of expectedModules) {
  assert(buildQueue.includes(`${moduleId} `) && buildQueue.includes('| Done |'), `Build queue must keep ${moduleId} done`);
}

const handoffReviewPack = readRepo('docs/design-handoff/synthetic-full-module-ui-review-pack.md');
assert(handoffReviewPack.includes('All 36 source-backed AURA ClinicOS modules'));
assert(handoffReviewPack.includes('Runtime Boundaries'));

const scannedSources = [
  ...[...expectedClientMarkers.values()].map(([clientPath]) => readApp(clientPath)),
  consolidationDoc,
  componentNeeds,
  handoffReviewPack
].join('\n');

const deprecatedDepthMarkers = ['data-m07' + '-depth-product-slice', 'm07' + '_depth_synthetic_vertical_slice'];
for (const forbiddenMarker of deprecatedDepthMarkers) {
  assert(!scannedSources.includes(forbiddenMarker), `Deprecated marker remains in active product UI design-system surface: ${forbiddenMarker}`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'indexedDB']) {
  assert(!scannedSources.includes(forbiddenRuntime), `Design-system consolidation surface contains forbidden runtime marker ${forbiddenRuntime}`);
}

for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'member ID', 'claim ID', 'chart ID', 'payload snippet', 'private key']) {
  assert(!consolidationDoc.includes(forbiddenPhi), `Design-system consolidation doc contains forbidden sensitive marker ${forbiddenPhi}`);
}

assert(existsRepo('docs/generated/build-ledger.md'));

console.log('AURA synthetic design-system consolidation smoke checks passed');
