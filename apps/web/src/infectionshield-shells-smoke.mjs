import assert from 'node:assert/strict';

import {
  getInfectionShieldRouteShell,
  getInfectionShieldRouteShellBySlug,
  getInfectionShieldScreenShell,
  getInfectionShieldShellsForState,
  infectionShieldRuntimeRoutes,
  infectionShieldScreenShells,
  infectionShieldShellCatalog,
  infectionShieldShellSafety,
  infectionShieldStateKeys,
  renderInfectionShieldShell,
  validateInfectionShieldShellCatalog
} from './infectionshield-shells.mjs';

const expectedRoutes = [
  '/app/m14/infectionshield-room-board',
  '/app/m14/ppe-readiness-panel',
  '/app/m14/cleaning-task-board',
  '/app/m14/exposure-reconstruction-graph',
  '/app/m14/equipment-contamination-queue'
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
    assert(!forbiddenKeys.has(key), `InfectionShield shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(infectionShieldShellSafety.syntheticDataOnly, true);
assert.equal(infectionShieldShellSafety.productBehaviorImplemented, false);
assert.equal(infectionShieldShellSafety.runtimeAppImplemented, true);
assert.equal(infectionShieldShellSafety.runtimeShellImplemented, true);
assert.equal(infectionShieldShellSafety.callsApi, false);
assert.equal(infectionShieldShellSafety.emitsEvents, false);
assert.equal(infectionShieldShellSafety.performsWorkflowRouting, false);
assert.equal(infectionShieldShellSafety.performsDatabaseAccess, false);
assert.equal(infectionShieldShellSafety.performsWriteback, false);
assert.equal(infectionShieldShellSafety.performsInfectionRiskScreening, false);
assert.equal(infectionShieldShellSafety.performsDirectRoomingDecisioning, false);
assert.equal(infectionShieldShellSafety.performsRoomAssignment, false);
assert.equal(infectionShieldShellSafety.releasesRooms, false);
assert.equal(infectionShieldShellSafety.createsCleaningTasks, false);
assert.equal(infectionShieldShellSafety.verifiesRoomCleanState, false);
assert.equal(infectionShieldShellSafety.startsContactTimeTimers, false);
assert.equal(infectionShieldShellSafety.completesContactTime, false);
assert.equal(infectionShieldShellSafety.confirmsPpeReadiness, false);
assert.equal(infectionShieldShellSafety.updatesPpeInventory, false);
assert.equal(infectionShieldShellSafety.recordsEquipmentCleaning, false);
assert.equal(infectionShieldShellSafety.performsExposureReconstruction, false);
assert.equal(infectionShieldShellSafety.calculatesExposureWindows, false);
assert.equal(infectionShieldShellSafety.usesStaffLocationAnalytics, false);
assert.equal(infectionShieldShellSafety.sendsPatientArrivalInstructions, false);
assert.equal(infectionShieldShellSafety.overridesInfectionControlPolicy, false);
assert.equal(infectionShieldShellSafety.determinesClinicalAppropriateness, false);
assert.equal(infectionShieldShellSafety.performsClinicalDecisioning, false);
assert.equal(infectionShieldShellSafety.performsBillingCodingOrClaimActions, false);

assert.equal(infectionShieldScreenShells.length, 5);
assert.deepEqual(infectionShieldScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(infectionShieldRuntimeRoutes.length, 5);
assert.deepEqual(infectionShieldRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(infectionShieldShellCatalog.module?.moduleId, 'M14');
assert(infectionShieldShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M14Health'));
assert(infectionShieldShellCatalog.events.some((event) => event.eventName === 'infection.screen.completed'));
assert(infectionShieldShellCatalog.events.some((event) => event.eventName === 'room.clean.verified'));
assert(infectionShieldShellCatalog.databaseObjects.some((table) => table.name === 'aura.m14_infection_screen'));
assert(infectionShieldShellCatalog.databaseObjects.some((table) => table.name === 'aura.m14_room_clean_state'));
assert(infectionShieldShellCatalog.rbacGrants.some((grant) => grant.role === 'MA'));
assert(infectionShieldShellCatalog.tests.some((testRef) => testRef.testRef === 'M14_ui_core_behavior'));

for (const shell of infectionShieldScreenShells) {
  assert.equal(shell.moduleId, 'M14');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(infectionShieldRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(infectionShieldRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(infectionShieldStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('NP-required clinical decisions')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('infection.screen.completed'));
  assert(shell.sourceTrace.testRefs.includes('M14_ui_core_behavior'));
  assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
  assert(shell.detailBlueprint.viewModelFields.includes('approvalContext'));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not screen infection risk')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not reconstruct exposure windows')));
  assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not screen patients')));
}

const roomBoard = getInfectionShieldScreenShell('M14-S01');
assert(roomBoard?.detailBlueprint, 'M14-S01 should expose static shell detail blueprint');
assert(roomBoard.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Filter bar')));
assert(roomBoard.detailBlueprint.primaryActions.includes('block unsafe room release'));
assert(roomBoard.detailBlueprint.primaryActions.includes('confirm PPE readiness'));
assert(roomBoard.detailBlueprint.primaryActions.includes('create cleaning task'));
assert(roomBoard.acceptanceCriteria.some((criterion) => criterion.includes('saved views')));

const ppePanel = getInfectionShieldScreenShell('M14-S02');
assert(ppePanel?.detailBlueprint, 'M14-S02 should expose static shell detail blueprint');
assert(ppePanel.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Compact header')));
assert(ppePanel.detailBlueprint.primaryActions.includes('confirm PPE readiness'));
assert(ppePanel.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('PPE state')));

const cleaningBoard = getInfectionShieldScreenShell('M14-S03');
assert(cleaningBoard?.detailBlueprint, 'M14-S03 should expose static shell detail blueprint');
assert(cleaningBoard.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Filter bar')));
assert(cleaningBoard.detailBlueprint.primaryActions.includes('create cleaning task'));
assert(cleaningBoard.sourceTrace.databaseObjects.includes('aura.m14_cleaning_task'));

const exposureGraph = getInfectionShieldScreenShell('M14-S04');
assert(exposureGraph?.detailBlueprint, 'M14-S04 should expose static shell detail blueprint');
assert(exposureGraph.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Visualization canvas')));
assert(exposureGraph.detailBlueprint.primaryActions.includes('export permitted evidence'));
assert(exposureGraph.sourceTrace.eventNames.includes('exposure.window.created'));

const equipmentQueue = getInfectionShieldScreenShell('M14-S05');
assert(equipmentQueue?.detailBlueprint, 'M14-S05 should expose static shell detail blueprint');
assert(equipmentQueue.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Filter bar')));
assert(equipmentQueue.detailBlueprint.primaryActions.includes('block unsafe room release'));
assert(equipmentQueue.sourceTrace.databaseObjects.includes('aura.m14_equipment_clean_state'));

assert.equal(getInfectionShieldScreenShell('M14-S01')?.route, '/app/m14/infectionshield-room-board');
assert.equal(getInfectionShieldRouteShell('/app/m14/equipment-contamination-queue')?.screenId, 'M14-S05');
assert.equal(getInfectionShieldRouteShellBySlug('equipment-contamination-queue')?.screenId, 'M14-S05');
assert.equal(getInfectionShieldScreenShell('UNKNOWN'), undefined);
assert.equal(getInfectionShieldRouteShell('/unknown'), undefined);
assert.equal(getInfectionShieldRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getInfectionShieldShellsForState('unknown-state'), []);
assert.equal(getInfectionShieldShellsForState('permission-denied').length, 5);

const rendered = renderInfectionShieldShell('M14-S01', { stateKey: 'permission-denied' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="InfectionShield room board shell"'));
assert(rendered?.includes('data-module-id="M14"'));
assert(rendered?.includes('data-screen-id="M14-S01"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderInfectionShieldShell('M14-S01', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderInfectionShieldShell('UNKNOWN'), undefined);

const validation = validateInfectionShieldShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(infectionShieldShellCatalog);

console.log('AURA InfectionShield web shell smoke checks passed');
