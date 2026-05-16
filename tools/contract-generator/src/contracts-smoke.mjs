import fs from 'node:fs';
import path from 'node:path';
import {
  contractMaps,
  contracts,
  databaseObjects,
  events,
  eventsByName,
  getEvent,
  getModule,
  getOperation,
  getRbacGrantsForModule,
  getRoute,
  getScreen,
  getTestsForModule,
  modules,
  modulesById,
  operations,
  operationsById,
  rbacGrants,
  routes,
  routesByPath,
  screens,
  screensById,
  testReferences,
} from '../../../packages/contracts/src/index.mjs';

const root = process.cwd();

function read(relPath) {
  return fs.readFileSync(path.join(root, relPath), 'utf8');
}

function readJson(relPath) {
  return JSON.parse(read(relPath));
}

function countCsvRows(relPath) {
  const rows = read(relPath)
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);
  return Math.max(0, rows.length - 1);
}

function countGeneratedGaps() {
  return [...read('docs/generated/SPEC_GAPS.md').matchAll(/^## SPEC_GAP-AUTO-/gm)].length;
}

function assertEqual(label, actual, expected) {
  if (actual !== expected) {
    throw new Error(`${label} mismatch: expected ${expected}, received ${actual}`);
  }
}

function assertTrue(label, value) {
  if (value !== true) {
    throw new Error(`${label} expected true`);
  }
}

function assertFalse(label, value) {
  if (value !== false) {
    throw new Error(`${label} expected false`);
  }
}

const expected = {
  modules: readJson('docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json').length,
  screens: readJson('docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json').screens.length,
  routes: readJson('docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json').routes.length,
  openapiOperations: [...read('docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml').matchAll(/^\s+operationId:\s*([A-Za-z0-9_.:-]+)\s*$/gm)].length,
  databaseTables: [...read('docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql').matchAll(/CREATE\s+TABLE\s+IF\s+NOT\s+EXISTS\s+([A-Za-z0-9_".]+)\s*\(/gim)].length,
  events: readJson('docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json').length,
  rbacRows: countCsvRows('docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv'),
  testReferences: readJson('docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json').testCases.length,
  backlogItems: readJson('docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json').length,
  generatedSpecGaps: countGeneratedGaps(),
};

assertEqual('module count', contracts.modules.length, expected.modules);
assertEqual('screen count', contracts.screens.length, expected.screens);
assertEqual('route count', contracts.routes.length, expected.routes);
assertEqual('OpenAPI operation count', contracts.openapiOperations.length, expected.openapiOperations);
assertEqual('database table count', contracts.database.tables.length, expected.databaseTables);
assertEqual('event count', contracts.events.length, expected.events);
assertEqual('RBAC row count', contracts.rbacPermissions.length, expected.rbacRows);
assertEqual('test reference count', contracts.testReferences.length, expected.testReferences);
assertEqual('backlog item count', contracts.backlogItems.length, expected.backlogItems);
assertEqual('generated SPEC_GAP count', contracts.sourceHealth.generatedSpecGaps, expected.generatedSpecGaps);
assertEqual('generated SPEC_GAP source count', expected.generatedSpecGaps, 0);
assertTrue('synthetic data only flag', contracts.safety.syntheticDataOnly);
assertTrue('source of truth only flag', contracts.safety.sourceOfTruthOnly);
assertTrue('no autonomous clinical/billing/coding/claim actions flag', contracts.safety.noAutonomousClinicalBillingCodingOrClaimActions);
assertFalse('product behavior implemented flag', contracts.safety.productBehaviorImplemented);

assertEqual('module export count', modules.length, expected.modules);
assertEqual('screen export count', screens.length, expected.screens);
assertEqual('route export count', routes.length, expected.routes);
assertEqual('operation export count', operations.length, expected.openapiOperations);
assertEqual('event export count', events.length, expected.events);
assertEqual('RBAC export count', rbacGrants.length, expected.rbacRows);
assertEqual('test export count', testReferences.length, expected.testReferences);

assertEqual('module map lookup', modulesById.M00?.moduleId, 'M00');
assertEqual('contract map lookup', contractMaps.modulesById.M00?.moduleId, 'M00');
assertEqual('screen map lookup', screensById['M00-S01']?.screenId, 'M00-S01');
assertEqual('route map lookup', routesByPath['/app/m00/tenant-setup-wizard']?.screenId, 'M00-S01');
assertEqual('operation map lookup', operationsById.getApiV61M00Health?.path, '/api/v6.1/m00/health');
assertEqual('event map lookup', eventsByName['tenant.created']?.moduleId, 'M00');
assertEqual('database object lookup', databaseObjects.tablesByName['aura.tenant']?.name, 'aura.tenant');

assertEqual('getModule known', getModule('M00')?.moduleId, 'M00');
assertEqual('getScreen known', getScreen('M00-S01')?.route, '/app/m00/tenant-setup-wizard');
assertEqual('getRoute known', getRoute('/app/m00/tenant-setup-wizard')?.screenId, 'M00-S01');
assertEqual('getOperation known', getOperation('getApiV61M00Health')?.moduleId, 'M00');
assertEqual('getEvent known', getEvent('tenant.created')?.moduleId, 'M00');
assertTrue('RBAC grants array known', getRbacGrantsForModule('M00').length > 0);
assertTrue('tests array known', getTestsForModule('M00').length > 0);

assertEqual('getModule unknown', getModule('M99'), undefined);
assertEqual('getScreen unknown', getScreen('M99-S99'), undefined);
assertEqual('getRoute unknown', getRoute('/app/unknown'), undefined);
assertEqual('getOperation unknown', getOperation('missingOperation'), undefined);
assertEqual('getEvent unknown', getEvent('missing.event'), undefined);
assertEqual('RBAC grants unknown empty', getRbacGrantsForModule('M99').length, 0);
assertEqual('tests unknown empty', getTestsForModule('M99').length, 0);

console.log(JSON.stringify({
  modules: contracts.modules.length,
  screens: contracts.screens.length,
  routes: contracts.routes.length,
  openapiOperations: contracts.openapiOperations.length,
  databaseTables: contracts.database.tables.length,
  events: contracts.events.length,
  rbacRows: contracts.rbacPermissions.length,
  testReferences: contracts.testReferences.length,
  backlogItems: contracts.backlogItems.length,
  generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
  productBehaviorImplemented: contracts.safety.productBehaviorImplemented
}, null, 2));
