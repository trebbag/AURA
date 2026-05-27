import assert from 'node:assert/strict';

import {
  buildM07M16M17SyntheticClinicWorkflowReport,
  validateM07M16M17SyntheticClinicWorkflow
} from './m07-m16-m17-synthetic-clinic-workflow.mjs';
import {
  buildSyntheticClinicDayReadinessReport,
  getSyntheticClinicDayModuleRoutes,
  getSyntheticClinicDayRoute,
  syntheticClinicDayModules,
  syntheticClinicDayScenario,
  syntheticClinicDayWorkflowRoutes,
  validateSyntheticClinicDayReadiness
} from './synthetic-clinic-day-readiness.mjs';

const expectedModules = Object.freeze(['M03', 'M07', 'M08', 'M11', 'M13', 'M16', 'M17', 'M19']);
const expectedExpansionModules = Object.freeze(['M03', 'M08', 'M11', 'M13', 'M19']);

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
  'ssn',
  'token',
  'secret',
  'payloadSnippet',
  'clinicalText',
  'billingText',
  'aiOutput'
]);

function assertNoForbiddenKeys(value, path = '$') {
  if (!value || typeof value !== 'object') return;

  for (const [key, nestedValue] of Object.entries(value)) {
    assert(!forbiddenKeys.has(key), `Clinic-day readiness exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.deepEqual(
  syntheticClinicDayModules.map((module) => module.moduleId),
  expectedModules
);
assert.equal(syntheticClinicDayWorkflowRoutes.length, 40);
assert.equal(syntheticClinicDayScenario.visitRows.length, 4);
assert.equal(syntheticClinicDayScenario.safety.syntheticDataOnly, true);
assert.equal(syntheticClinicDayScenario.safety.clinicDayReadinessImplemented, true);
assert.equal(syntheticClinicDayScenario.safety.productBehaviorImplemented, false);
assert.equal(syntheticClinicDayScenario.safety.callsApi, false);
assert.equal(syntheticClinicDayScenario.safety.enforcesRbac, false);
assert.equal(syntheticClinicDayScenario.safety.createsAuditRecords, false);
assert.equal(syntheticClinicDayScenario.safety.persistsAuditRecords, false);
assert.equal(syntheticClinicDayScenario.safety.performsDatabaseAccess, false);
assert.equal(syntheticClinicDayScenario.safety.emitsEvents, false);
assert.equal(syntheticClinicDayScenario.safety.performsWorkflowRouting, false);
assert.equal(syntheticClinicDayScenario.safety.performsWriteback, false);
assert.equal(syntheticClinicDayScenario.safety.sendsPatientCommunications, false);
assert.equal(syntheticClinicDayScenario.safety.performsClinicalDecisioning, false);
assert.equal(syntheticClinicDayScenario.safety.performsBillingCodingOrClaimActions, false);
assert.equal(syntheticClinicDayScenario.safety.performsInfectionControlDecisioning, false);
assert.equal(syntheticClinicDayScenario.safety.performsAiBehavior, false);

for (const moduleId of expectedExpansionModules) {
  assert.equal(getSyntheticClinicDayModuleRoutes(moduleId).length, 5, `${moduleId} should expose five clinic-day routes`);
}

assert.equal(getSyntheticClinicDayRoute('M03-S01')?.route, '/app/m03/visit-readiness-graph-canvas');
assert.equal(getSyntheticClinicDayRoute('M08-S01')?.route, '/app/m08/front-desk-cockpit');
assert.equal(getSyntheticClinicDayRoute('M11-S01')?.route, '/app/m11/revenue-readiness-board');
assert.equal(getSyntheticClinicDayRoute('M13-S01')?.route, '/app/m13/qualityguard-registry');
assert.equal(getSyntheticClinicDayRoute('M19-S01')?.route, '/app/m19/flow-command-center');
assert.equal(getSyntheticClinicDayRoute('UNKNOWN'), undefined);

const existingWorkflowReport = buildM07M16M17SyntheticClinicWorkflowReport();
assert.equal(existingWorkflowReport.routeCount, 15);
assert.equal(existingWorkflowReport.productBehaviorImplemented, false);
assert.equal(validateM07M16M17SyntheticClinicWorkflow().ok, true);

const report = buildSyntheticClinicDayReadinessReport();
assert.equal(report.specGapId, 'SPEC_GAP-0959');
assert.equal(report.moduleCount, 8);
assert.equal(report.routeCount, 40);
assert.equal(report.expansionModuleCount, 5);
assert.equal(report.expansionRouteCount, 25);
assert.equal(report.existingWorkflowRouteCount, 15);
assert.equal(report.visitCount, 4);
assert.equal(report.m03RouteCount, 5);
assert.equal(report.m08RouteCount, 5);
assert.equal(report.m11RouteCount, 5);
assert.equal(report.m13RouteCount, 5);
assert.equal(report.m19RouteCount, 5);
assert.deepEqual(report.forbiddenMatches, []);
assert.equal(report.productBehaviorImplemented, false);
assert.equal(report.callsApi, false);
assert.equal(report.enforcesRbac, false);
assert.equal(report.persistsAuditRecords, false);
assert.equal(report.performsDatabaseAccess, false);
assert.equal(report.emitsEvents, false);
assert.equal(report.performsWorkflowRouting, false);
assert.equal(report.performsWriteback, false);
assert.equal(report.sendsPatientCommunications, false);
assert.equal(report.performsClinicalDecisioning, false);
assert.equal(report.performsBillingCodingOrClaimActions, false);
assert.equal(report.performsInfectionControlDecisioning, false);
assert.equal(report.performsAiBehavior, false);

assertNoForbiddenKeys(syntheticClinicDayScenario);
assertNoForbiddenKeys(syntheticClinicDayWorkflowRoutes);

const validation = validateSyntheticClinicDayReadiness();
assert.equal(validation.ok, true);
assert.deepEqual(validation.errors, []);

console.log('AURA synthetic clinic-day readiness smoke checks passed');

