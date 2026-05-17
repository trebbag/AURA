import assert from 'node:assert/strict';

import {
  buildShellHarnessReport,
  getShellHarnessModule,
  shellHarnessModules,
  shellHarnessSafety,
  validateShellHarnessCoverage
} from './index.mjs';

const expectedModuleIds = ['M02', 'M07', 'M08', 'M11', 'M13', 'M14', 'M15', 'M16', 'M23'];
const forbiddenKeys = new Set([
  'address',
  'dateOfBirth',
  'dob',
  'email',
  'firstName',
  'lastName',
  'mrn',
  'patientName',
  'phone',
  'ssn'
]);

function assertNoForbiddenKeys(value, path = '$') {
  if (!value || typeof value !== 'object') return;

  for (const [key, nestedValue] of Object.entries(value)) {
    assert(!forbiddenKeys.has(key), `Test harness exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(shellHarnessSafety.syntheticDataOnly, true);
assert.equal(shellHarnessSafety.productBehaviorImplemented, false);
assert.equal(shellHarnessSafety.containsPhi, false);
assert.equal(shellHarnessSafety.containsSecrets, false);
assert.equal(shellHarnessSafety.callsApi, false);
assert.equal(shellHarnessSafety.performsWorkflowRouting, false);
assert.equal(shellHarnessSafety.performsDatabaseAccess, false);
assert.equal(shellHarnessSafety.persistsAuditLog, false);
assert.equal(shellHarnessSafety.performsWriteback, false);
assert.equal(shellHarnessSafety.emitsEvents, false);
assert.equal(shellHarnessSafety.sendsPatientCommunications, false);
assert.equal(shellHarnessSafety.performsClinicalDecisioning, false);
assert.equal(shellHarnessSafety.performsBillingCodingOrClaimActions, false);
assert.equal(shellHarnessSafety.implementsRuntimeBehavior, false);

assert.deepEqual(shellHarnessModules.map((module) => module.moduleId), expectedModuleIds);
assert.equal(getShellHarnessModule('M23')?.label, 'Copilot');
assert.equal(getShellHarnessModule('UNKNOWN'), undefined);

const report = buildShellHarnessReport();
assert.equal(report.sourceHealth.generatedSpecGaps, 0);
assert.equal(report.sourceHealth.productBehaviorImplemented, false);
assert.equal(report.expectedModuleCount, expectedModuleIds.length);
assert.equal(report.expectedScreenCount, expectedModuleIds.length * 5);
assert.equal(report.expectedRouteCount, expectedModuleIds.length * 5);
assert.equal(report.modules.length, expectedModuleIds.length);

for (const moduleReport of report.modules) {
  assert(expectedModuleIds.includes(moduleReport.moduleId), `Unexpected module ${moduleReport.moduleId}`);
  assert.equal(moduleReport.validationOk, true, `${moduleReport.moduleId} catalog validation should pass`);
  assert.equal(moduleReport.generatedSpecGaps, 0, `${moduleReport.moduleId} should keep generated gaps at zero`);
  assert.equal(moduleReport.screenCount, 5, `${moduleReport.moduleId} should expose five shell screens`);
  assert.equal(moduleReport.routeCount, 5, `${moduleReport.moduleId} should expose five runtime routes`);
  assert(moduleReport.operationCount > 0, `${moduleReport.moduleId} should retain operation traceability`);
  assert(moduleReport.eventCount > 0, `${moduleReport.moduleId} should retain event traceability`);
  assert(moduleReport.databaseObjectCount > 0, `${moduleReport.moduleId} should retain database-object traceability`);
  assert(moduleReport.rbacGrantCount > 0, `${moduleReport.moduleId} should retain RBAC traceability`);
  assert(moduleReport.testCount > 0, `${moduleReport.moduleId} should retain test traceability`);
  assert.equal(moduleReport.enabledActions.length, 0, `${moduleReport.moduleId} shell actions must stay disabled`);
  assert.equal(moduleReport.enabledRuntimeRoutes.length, 0, `${moduleReport.moduleId} runtime routes must stay disabled`);
  assert.equal(moduleReport.routeContractMismatches.length, 0, `${moduleReport.moduleId} routes must match contracts`);
  assert.equal(moduleReport.screenContractMismatches.length, 0, `${moduleReport.moduleId} screens must match contracts`);
  assert.equal(moduleReport.missingDisabledBoundaryFlags.length, 0, `${moduleReport.moduleId} disabled boundary flags must remain false`);
  assert.equal(moduleReport.productBehaviorImplemented, false, `${moduleReport.moduleId} must not mark product behavior implemented`);
  assert(moduleReport.routes.every((route) => route.startsWith(`/app/${moduleReport.moduleId.toLowerCase()}/`)));
}

const m23Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M23');
assert(m23Report, 'M23 report should be present');
assert(m23Report.routes.includes('/app/m23/copilot-panel'));
assert(m23Report.routes.includes('/app/m23/rag-source-viewer'));

const m02Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M02');
assert(m02Report, 'M02 report should be present');
assert(m02Report.routes.includes('/app/m02/live-clinic-map'));
assert(m02Report.routes.includes('/app/m02/rtls-simulation-console'));

const validation = validateShellHarnessCoverage();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.modulesWithValidationFailures, []);
assert.deepEqual(validation.modulesWithWrongScreenCount, []);
assert.deepEqual(validation.modulesWithWrongRouteCount, []);
assert.deepEqual(validation.modulesWithEnabledActions, []);
assert.deepEqual(validation.modulesWithEnabledRuntimeRoutes, []);
assert.deepEqual(validation.modulesWithContractMismatches, []);
assert.deepEqual(validation.modulesWithMissingDisabledBoundaryFlags, []);
assert.deepEqual(validation.modulesWithProductBehavior, []);

assertNoForbiddenKeys(report);
assertNoForbiddenKeys(shellHarnessModules);

console.log('AURA deterministic shell harness smoke checks passed');
