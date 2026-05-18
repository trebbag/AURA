import assert from 'node:assert/strict';

import {
  buildShellHarnessReport,
  getShellHarnessModule,
  shellHarnessModules,
  shellHarnessSafety,
  validateShellHarnessCoverage
} from './index.mjs';

const expectedModuleIds = [
  'M34',
  'M00',
  'M01',
  'M03',
  'M04',
  'M05',
  'M06',
  'M07',
  'M08',
  'M09',
  'M10',
  'M16',
  'M17',
  'M18',
  'M19',
  'M20',
  'M11',
  'M12',
  'M21',
  'M13',
  'M14',
  'M15',
  'M02',
  'M23'
];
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
assert.equal(getShellHarnessModule('M04')?.label, 'Work');
assert.equal(getShellHarnessModule('M34')?.expectedRbacGrantCount, 0);
assert.equal(getShellHarnessModule('M34')?.expectedTestCount, 0);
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
  assert.equal(moduleReport.rbacGrantCount, moduleReport.expectedRbacGrantCount, `${moduleReport.moduleId} should match source-backed RBAC traceability`);
  assert.equal(moduleReport.testCount, moduleReport.expectedTestCount, `${moduleReport.moduleId} should match source-backed test traceability`);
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

const m34Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M34');
assert(m34Report, 'M34 report should be present');
assert.equal(m34Report.testCount, 0);
assert(m34Report.routes.includes('/app/m34/developer-portal-home'));
assert(m34Report.routes.includes('/app/m34/codex-build-harness-dashboard'));

const m00Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M00');
assert(m00Report, 'M00 report should be present');
assert(m00Report.routes.includes('/app/m00/tenant-setup-wizard'));
assert(m00Report.routes.includes('/app/m00/environment-readiness-board'));

const m01Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M01');
assert(m01Report, 'M01 report should be present');
assert(m01Report.routes.includes('/app/m01/role-builder'));
assert(m01Report.routes.includes('/app/m01/break-glass-console'));

const m03Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M03');
assert(m03Report, 'M03 report should be present');
assert(m03Report.routes.includes('/app/m03/visit-readiness-graph-canvas'));
assert(m03Report.routes.includes('/app/m03/cross-module-dependency-view'));

const m04Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M04');
assert(m04Report, 'M04 report should be present');
assert(m04Report.routes.includes('/app/m04/work-queue-board'));
assert(m04Report.routes.includes('/app/m04/temporal-execution-trace'));

const m05Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M05');
assert(m05Report, 'M05 report should be present');
assert(m05Report.routes.includes('/app/m05/panel-risk-registry'));
assert(m05Report.routes.includes('/app/m05/value-based-opportunity-explorer'));

const m06Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M06');
assert(m06Report, 'M06 report should be present');
assert(m06Report.routes.includes('/app/m06/smart-schedule-board'));
assert(m06Report.routes.includes('/app/m06/provider-ma-continuity-map'));

const m09Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M09');
assert(m09Report, 'M09 report should be present');
assert(m09Report.routes.includes('/app/m09/records-retrieval-workbench'));
assert(m09Report.routes.includes('/app/m09/source-provenance-viewer'));

const m10Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M10');
assert(m10Report, 'M10 report should be present');
assert(m10Report.routes.includes('/app/m10/medication-review-workbench'));
assert(m10Report.routes.includes('/app/m10/refill-synchronization-panel'));

const m12Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M12');
assert(m12Report, 'M12 report should be present');
assert(m12Report.routes.includes('/app/m12/payer-rules-library'));
assert(m12Report.routes.includes('/app/m12/denial-prevention-queue'));

const m17Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M17');
assert(m17Report, 'M17 report should be present');
assert(m17Report.routes.includes('/app/m17/np-decision-cockpit'));
assert(m17Report.routes.includes('/app/m17/supervision-review-queue'));

const m18Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M18');
assert(m18Report, 'M18 report should be present');
assert(m18Report.routes.includes('/app/m18/patient-concierge-inbox'));
assert(m18Report.routes.includes('/app/m18/patient-financial-message-console'));

const m19Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M19');
assert(m19Report, 'M19 report should be present');
assert(m19Report.routes.includes('/app/m19/flow-command-center'));
assert(m19Report.routes.includes('/app/m19/autopilot-recommendation-queue'));

const m20Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M20');
assert(m20Report, 'M20 report should be present');
assert(m20Report.routes.includes('/app/m20/asset-command-board'));
assert(m20Report.routes.includes('/app/m20/inventory-event-timeline'));

const m21Report = report.modules.find((moduleReport) => moduleReport.moduleId === 'M21');
assert(m21Report, 'M21 report should be present');
assert(m21Report.routes.includes('/app/m21/claimguard-prebill-board'));
assert(m21Report.routes.includes('/app/m21/denial-learning-console'));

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
