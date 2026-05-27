import assert from 'node:assert/strict';

import {
  buildM14SyntheticInfectionShieldReport,
  getM14SyntheticInfectionShieldScreen,
  m14SyntheticInfectionShieldSafety,
  m14SyntheticInfectionShieldScenario,
  m14SyntheticInfectionShieldScreens,
  validateM14SyntheticInfectionShieldSlice
} from './m14-synthetic-infectionshield-slice.mjs';

const expectedRoutes = [
  '/app/m14/infectionshield-room-board',
  '/app/m14/ppe-readiness-panel',
  '/app/m14/cleaning-task-board',
  '/app/m14/exposure-reconstruction-graph',
  '/app/m14/equipment-contamination-queue'
];

const allowedTrueFlags = new Set(['syntheticDataOnly', 'browserVisibleProductSurface', 'connectedToClinicDayWorkflow']);
const allowedNumberFlags = new Set(['connectedClinicDayRouteCount', 'routeCount']);

for (const [key, value] of Object.entries(m14SyntheticInfectionShieldSafety)) {
  if (allowedTrueFlags.has(key)) {
    assert.equal(value, true, `${key} should be true`);
    continue;
  }
  if (allowedNumberFlags.has(key)) {
    assert.equal(typeof value, 'number', `${key} should be numeric`);
    continue;
  }
  assert.equal(value, false, `${key} should remain false`);
}

assert.equal(m14SyntheticInfectionShieldScenario.scenarioId, 'M14_SYNTHETIC_INFECTIONSHIELD_SAFETY_SLICE');
assert.equal(m14SyntheticInfectionShieldScenario.routeCount, 5);
assert.equal(m14SyntheticInfectionShieldScenario.connectedClinicDayRouteCount, 40);
assert.equal(m14SyntheticInfectionShieldScenario.safetyContexts.length, 4);
assert.deepEqual(m14SyntheticInfectionShieldScreens.map((screen) => screen.route), expectedRoutes);

for (const screen of m14SyntheticInfectionShieldScreens) {
  assert.equal(screen.screenId.startsWith('M14-S'), true);
  assert(screen.disabledActionLabels.every((label) => label.endsWith('disabled')));
  assert(screen.surfaceRows.every((row) => row.includes('/')));
  assert(screen.surfaceRows.some((row) => row.includes('no ') || row.includes('review')));
  assert(getM14SyntheticInfectionShieldScreen(screen.screenId));
}

assert.equal(getM14SyntheticInfectionShieldScreen('UNKNOWN'), undefined);
assert(m14SyntheticInfectionShieldScenario.disabledBehaviorLabels.includes('no_infection_risk_screening'));
assert(m14SyntheticInfectionShieldScenario.disabledBehaviorLabels.includes('no_direct_rooming_decision'));
assert(m14SyntheticInfectionShieldScenario.disabledBehaviorLabels.includes('no_room_release'));
assert(m14SyntheticInfectionShieldScenario.disabledBehaviorLabels.includes('no_exposure_reconstruction'));
assert(m14SyntheticInfectionShieldScenario.disabledBehaviorLabels.includes('no_policy_override'));

const report = buildM14SyntheticInfectionShieldReport();
assert.equal(report.routeCount, 5);
assert.equal(report.connectedClinicDayRouteCount, 40);
assert.equal(report.runtimeRouteCount, 5);
assert.equal(report.contextCount, 4);
assert.deepEqual(report.routes, expectedRoutes);
assert.equal(report.safety.productBehaviorImplemented, false);
assert.equal(report.safety.screensInfectionRisk, false);
assert.equal(report.safety.determinesDirectRooming, false);
assert.equal(report.safety.releasesRooms, false);
assert.equal(report.safety.verifiesRoomCleanState, false);
assert.equal(report.safety.performsExposureReconstruction, false);
assert.equal(report.safety.sendsPatientCommunications, false);

const validation = validateM14SyntheticInfectionShieldSlice();
assert.equal(validation.ok, true);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.enabledRuntimeFlags, []);
assert.deepEqual(validation.forbiddenFixtureKeys, []);
assert.equal(validation.productBehaviorImplemented, false);

console.log('AURA M14 synthetic InfectionShield safety slice smoke checks passed');
