import assert from 'node:assert/strict';

import {
  getRoomingRouteShell,
  getRoomingRouteShellBySlug,
  getRoomingScreenShell,
  getRoomingShellsForState,
  renderRoomingShell,
  roomingRuntimeRoutes,
  roomingScreenShells,
  roomingShellCatalog,
  roomingShellSafety,
  roomingStateKeys,
  validateRoomingShellCatalog
} from './rooming-shells.mjs';

const expectedRoutes = [
  '/app/m16/ma-rooming-cockpit',
  '/app/m16/telehealth-pre-rooming-panel',
  '/app/m16/vitals-protocol-assistant',
  '/app/m16/standing-order-panel',
  '/app/m16/final-handoff-screen'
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
    assert(!forbiddenKeys.has(key), `Rooming shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(roomingShellSafety.syntheticDataOnly, true);
assert.equal(roomingShellSafety.productBehaviorImplemented, false);
assert.equal(roomingShellSafety.runtimeAppImplemented, true);
assert.equal(roomingShellSafety.runtimeShellImplemented, true);
assert.equal(roomingShellSafety.callsApi, false);
assert.equal(roomingShellSafety.emitsEvents, false);
assert.equal(roomingShellSafety.performsWorkflowRouting, false);
assert.equal(roomingShellSafety.performsDatabaseAccess, false);
assert.equal(roomingShellSafety.performsWriteback, false);
assert.equal(roomingShellSafety.recordsVitals, false);
assert.equal(roomingShellSafety.performsScreening, false);
assert.equal(roomingShellSafety.performsStandingOrders, false);
assert.equal(roomingShellSafety.performsTelehealthPreRooming, false);
assert.equal(roomingShellSafety.performsRoomingCompletion, false);
assert.equal(roomingShellSafety.performsRedFlagTriage, false);
assert.equal(roomingShellSafety.generatesHandoff, false);
assert.equal(roomingShellSafety.finalizesHandoff, false);
assert.equal(roomingShellSafety.performsClinicalDecisioning, false);

assert.equal(roomingScreenShells.length, 5);
assert.deepEqual(roomingScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(roomingRuntimeRoutes.length, 5);
assert.deepEqual(roomingRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(roomingShellCatalog.module?.moduleId, 'M16');
assert(roomingShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M16Health'));
assert(roomingShellCatalog.events.some((event) => event.eventName === 'rooming.started'));
assert(roomingShellCatalog.databaseObjects.some((table) => table.name === 'aura.m16_rooming_session'));
assert(roomingShellCatalog.rbacGrants.some((grant) => grant.role === 'MA'));
assert(roomingShellCatalog.tests.some((testRef) => testRef.testRef === 'M16_ui_core_behavior'));

for (const shell of roomingScreenShells) {
  assert.equal(shell.moduleId, 'M16');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(roomingRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(roomingRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(roomingStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('staff-completed preparation')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('rooming.started'));
  assert(shell.sourceTrace.testRefs.includes('M16_ui_core_behavior'));
  assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
  assert(shell.detailBlueprint.viewModelFields.includes('approvalContext'));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not complete rooming')));
  assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not record vitals')));
}

const roomingCockpit = getRoomingScreenShell('M16-S01');
assert(roomingCockpit?.detailBlueprint, 'M16-S01 should expose static shell detail blueprint');
assert(roomingCockpit.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Sticky context header')));
assert(roomingCockpit.detailBlueprint.primaryActions.includes('open priority item'));
assert(roomingCockpit.acceptanceCriteria.some((criterion) => criterion.includes('safety-critical alerts')));

const telehealthPanel = getRoomingScreenShell('M16-S02');
assert(telehealthPanel?.detailBlueprint, 'M16-S02 should expose static shell detail blueprint');
assert(telehealthPanel.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Compact header')));
assert(telehealthPanel.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('telehealth pre-rooming must verify identity')));
assert(telehealthPanel.detailBlueprint.primaryActions.includes('edit permitted field'));

const vitalsAssistant = getRoomingScreenShell('M16-S03');
assert(vitalsAssistant?.detailBlueprint, 'M16-S03 should expose static shell detail blueprint');
assert(vitalsAssistant.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('repeat BP protocol')));
assert.equal(vitalsAssistant.safety.recordsVitals, false);

const standingOrderPanel = getRoomingScreenShell('M16-S04');
assert(standingOrderPanel?.detailBlueprint, 'M16-S04 should expose static shell detail blueprint');
assert(standingOrderPanel.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('execute standing orders')));
assert.equal(standingOrderPanel.safety.performsStandingOrders, false);

const finalHandoff = getRoomingScreenShell('M16-S05');
assert(finalHandoff?.detailBlueprint, 'M16-S05 should expose static shell detail blueprint');
assert(finalHandoff.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Audit trail and CopilotSidecar')));
assert(finalHandoff.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('staff-verified')));
assert(finalHandoff.detailBlueprint.primaryActions.includes('refresh data'));

assert.equal(getRoomingScreenShell('M16-S01')?.route, '/app/m16/ma-rooming-cockpit');
assert.equal(getRoomingRouteShell('/app/m16/final-handoff-screen')?.screenId, 'M16-S05');
assert.equal(getRoomingRouteShellBySlug('final-handoff-screen')?.screenId, 'M16-S05');
assert.equal(getRoomingScreenShell('UNKNOWN'), undefined);
assert.equal(getRoomingRouteShell('/unknown'), undefined);
assert.equal(getRoomingRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getRoomingShellsForState('unknown-state'), []);
assert.equal(getRoomingShellsForState('permission-denied').length, 5);

const rendered = renderRoomingShell('M16-S01', { stateKey: 'permission-denied' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="MA Rooming Cockpit shell"'));
assert(rendered?.includes('data-module-id="M16"'));
assert(rendered?.includes('data-screen-id="M16-S01"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderRoomingShell('M16-S01', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderRoomingShell('UNKNOWN'), undefined);

const validation = validateRoomingShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(roomingShellCatalog);

console.log('AURA Rooming web shell smoke checks passed');
