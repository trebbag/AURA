import assert from 'node:assert/strict';

import {
  getFixtureSourceHealth,
  getFixtureTestReferences,
  getReferenceClinic,
  getScenariosForModule,
  getSyntheticScenario,
  referenceClinic,
  referenceClinicFixtureFieldAllowlist,
  referenceClinicScenarioCatalog,
  syntheticFixtureSafety,
  syntheticFixturePrivacyHygieneGate,
  syntheticScenarios,
  validateSyntheticFixturePrivacyHygiene,
  validateFixtureSourceTrace
} from './index.mjs';

const requiredScenarioIds = [
  'awv-ippe-readiness',
  'tcm-transition-readiness',
  'chronic-follow-up-readiness',
  'telehealth-readiness',
  'respiratory-risk-direct-rooming',
  'procedure-visit-readiness',
  'rpm-setup-readiness',
  'non-autonomous-np-chart-review',
  'auth-denial-review',
  'dirty-room-block'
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
    assert(!forbiddenKeys.has(key), `Fixture exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(syntheticFixtureSafety.syntheticDataOnly, true);
assert.equal(syntheticFixtureSafety.productBehaviorImplemented, false);
assert.equal(syntheticFixtureSafety.containsPhi, false);
assert.equal(syntheticFixtureSafety.performsClinicalDecisioning, false);
assert.equal(syntheticFixtureSafety.performsBillingCodingOrClaimActions, false);
assert.equal(syntheticFixtureSafety.performsWorkflowRouting, false);
assert.equal(syntheticFixtureSafety.performsWriteback, false);
assert.equal(syntheticFixtureSafety.emitsEvents, false);

assert.equal(referenceClinicFixtureFieldAllowlist.specGapId, 'SPEC_GAP-0069');
assert.equal(referenceClinicFixtureFieldAllowlist.status, 'resolved');
assert.equal(referenceClinicFixtureFieldAllowlist.createsPatientFixtures, false);
assert.equal(referenceClinicFixtureFieldAllowlist.seedsDatabases, false);
assert.equal(referenceClinicFixtureFieldAllowlist.productBehaviorImplemented, false);
assert(referenceClinicFixtureFieldAllowlist.allowedReferenceClinicFields.includes('defaultSlotMinutes'));
assert(referenceClinicFixtureFieldAllowlist.forbiddenFields.includes('mrn'));
assert(referenceClinicFixtureFieldAllowlist.forbiddenFields.includes('patientName'));

assert.equal(getReferenceClinic(), referenceClinic);
assert.equal(referenceClinic.defaultSlotMinutes, 30);
assert.equal(referenceClinic.personnel.nursePractitioners.length, 4);
assert.equal(referenceClinic.personnel.medicalAssistants.length, 4);
assert.equal(
  referenceClinic.personnel.nursePractitioners.filter((actor) => actor.chartReviewRequired).length,
  3
);
assert.equal(
  referenceClinic.personnel.medicalAssistants.every((actor) => actor.assignedNpActorId?.startsWith('synthetic-np-')),
  true
);

for (const scenarioId of requiredScenarioIds) {
  const scenario = getSyntheticScenario(scenarioId);
  assert(scenario, `Missing required synthetic scenario ${scenarioId}`);
  assert.equal(scenario.safety.productBehaviorImplemented, false);
  assert.equal(scenario.fixturePatientId.startsWith('synthetic-patient-'), true);
  assert(scenario.sourceTrace.moduleIds.length > 0);
  assert(scenario.expectedMetadataAssertions.some((value) => value.startsWith('source-linked-')));
}

assert.equal(getSyntheticScenario('unknown-scenario'), undefined);
assert.deepEqual(getScenariosForModule('UNKNOWN'), []);
assert(getScenariosForModule('M34').length >= requiredScenarioIds.length);
assert(getScenariosForModule('M03').some((scenario) => scenario.scenarioId === 'awv-ippe-readiness'));

assert.equal(referenceClinicScenarioCatalog.specGapId, 'SPEC_GAP-0070');
assert.equal(referenceClinicScenarioCatalog.status, 'resolved');
assert.equal(referenceClinicScenarioCatalog.referenceModel.nursePractitionerCount, 4);
assert.equal(referenceClinicScenarioCatalog.referenceModel.medicalAssistantCount, 4);
assert.equal(referenceClinicScenarioCatalog.referenceModel.defaultSlotMinutes, 30);
assert.equal(referenceClinicScenarioCatalog.referenceModel.supervisedNpChartReviewQueue, true);
assert.equal(referenceClinicScenarioCatalog.scenarioCount, requiredScenarioIds.length);
assert(referenceClinicScenarioCatalog.scenarios.every((scenario) => scenario.fixtureSubjectLabel === 'synthetic_subject_label_only'));
assert(referenceClinicScenarioCatalog.scenarios.every((scenario) => scenario.createsPatientRecord === false));
assert.equal(referenceClinicScenarioCatalog.createsPatientFixtures, false);
assert.equal(referenceClinicScenarioCatalog.persistsFixtures, false);
assert.equal(referenceClinicScenarioCatalog.productBehaviorImplemented, false);

assert.equal(syntheticFixturePrivacyHygieneGate.specGapId, 'SPEC_GAP-0071');
assert.equal(syntheticFixturePrivacyHygieneGate.status, 'resolved');
assert(syntheticFixturePrivacyHygieneGate.forbiddenValueCategories.includes('PHI-like values'));
assert(syntheticFixturePrivacyHygieneGate.forbiddenValueCategories.includes('clinical free text'));
assert(syntheticFixturePrivacyHygieneGate.forbiddenValueCategories.includes('billing free text'));
assert.equal(syntheticFixturePrivacyHygieneGate.createsPatientFixtures, false);
assert.equal(syntheticFixturePrivacyHygieneGate.persistsFixtures, false);

const sourceTrace = validateFixtureSourceTrace();
assert.equal(sourceTrace.ok, true);
assert.deepEqual(sourceTrace.missingModules, []);
assert.deepEqual(sourceTrace.missingBacklog, []);

const sourceHealth = getFixtureSourceHealth();
assert.equal(sourceHealth.generatedSpecGaps, 0);
assert.equal(sourceHealth.productBehaviorImplemented, false);
assert.equal(sourceHealth.referencedModuleCount, 7);
assert.equal(sourceHealth.referencedBacklogCount, 8);
assert(sourceHealth.referencedTestCount > 0);

assert(getFixtureTestReferences('M00').some((testRef) => testRef.testRef === 'M00_unit_core_behavior'));
assert.deepEqual(getFixtureTestReferences('M34'), []);

assertNoForbiddenKeys(referenceClinic);
assertNoForbiddenKeys(syntheticScenarios);
assertNoForbiddenKeys(referenceClinicScenarioCatalog);

const privacyHygiene = validateSyntheticFixturePrivacyHygiene();
assert.equal(privacyHygiene.ok, true);
assert.equal(privacyHygiene.specGapId, 'SPEC_GAP-0071');
assert.equal(privacyHygiene.generatedSpecGaps, 0);
assert.deepEqual(privacyHygiene.forbiddenKeyViolations, []);
assert.equal(privacyHygiene.createsPatientFixtures, false);
assert.equal(privacyHygiene.productBehaviorImplemented, false);

console.log('AURA synthetic fixture smoke checks passed');
