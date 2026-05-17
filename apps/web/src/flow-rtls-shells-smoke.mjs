import assert from 'node:assert/strict';

import {
  getFlowRtlsRouteShell,
  getFlowRtlsRouteShellBySlug,
  getFlowRtlsScreenShell,
  getFlowRtlsShellsForState,
  flowRtlsRuntimeRoutes,
  flowRtlsScreenShells,
  flowRtlsShellCatalog,
  flowRtlsMockAdapterContract,
  flowRtlsShellSafety,
  flowRtlsStateKeys,
  renderFlowRtlsShell,
  validateFlowRtlsShellCatalog
} from './flow-rtls-shells.mjs';

const expectedRoutes = [
  '/app/m02/live-clinic-map',
  '/app/m02/rtls-anchor-health-board',
  '/app/m02/location-confidence-timeline',
  '/app/m02/asset-proximity-view',
  '/app/m02/rtls-simulation-console'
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
    assert(!forbiddenKeys.has(key), `Flow RTLS shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(flowRtlsShellSafety.syntheticDataOnly, true);
assert.equal(flowRtlsShellSafety.productBehaviorImplemented, false);
assert.equal(flowRtlsShellSafety.runtimeAppImplemented, true);
assert.equal(flowRtlsShellSafety.runtimeShellImplemented, true);
assert.equal(flowRtlsShellSafety.callsApi, false);
assert.equal(flowRtlsShellSafety.emitsEvents, false);
assert.equal(flowRtlsShellSafety.performsWorkflowRouting, false);
assert.equal(flowRtlsShellSafety.performsDatabaseAccess, false);
assert.equal(flowRtlsShellSafety.performsWriteback, false);
assert.equal(flowRtlsShellSafety.mockAdapterBoundaryImplemented, true);
assert.equal(flowRtlsShellSafety.performsRtlsIngestion, false);
assert.equal(flowRtlsShellSafety.callsVendorRtlsAdapter, false);
assert.equal(flowRtlsShellSafety.callsAzureIotHub, false);
assert.equal(flowRtlsShellSafety.readsEdgeGateway, false);
assert.equal(flowRtlsShellSafety.buffersEdgeEvents, false);
assert.equal(flowRtlsShellSafety.replaysEvents, false);
assert.equal(flowRtlsShellSafety.normalizesLocationPings, false);
assert.equal(flowRtlsShellSafety.computesSemanticLocation, false);
assert.equal(flowRtlsShellSafety.computesRoomState, false);
assert.equal(flowRtlsShellSafety.computesAssetState, false);
assert.equal(flowRtlsShellSafety.computesDwellIntervals, false);
assert.equal(flowRtlsShellSafety.computesFlowSignals, false);
assert.equal(flowRtlsShellSafety.publishesLocationEvents, false);
assert.equal(flowRtlsShellSafety.simulatesLocationEvents, false);
assert.equal(flowRtlsShellSafety.performsLiveRtlsReads, false);
assert.equal(flowRtlsShellSafety.performsPatientTracking, false);
assert.equal(flowRtlsShellSafety.performsIndividualStaffLookup, false);
assert.equal(flowRtlsShellSafety.performsStaffProductivityScoring, false);
assert.equal(flowRtlsShellSafety.exposesUnnecessaryPhi, false);
assert.equal(flowRtlsShellSafety.assignsRooms, false);
assert.equal(flowRtlsShellSafety.performsOptimizerRoomAssignment, false);
assert.equal(flowRtlsShellSafety.overridesInfectionShield, false);
assert.equal(flowRtlsShellSafety.determinesClinicalAppropriateness, false);
assert.equal(flowRtlsShellSafety.performsClinicalDecisioning, false);
assert.equal(flowRtlsShellSafety.performsBillingCodingOrClaimActions, false);
assert.equal(flowRtlsMockAdapterContract.adapterEnabled, false);
assert.equal(flowRtlsMockAdapterContract.generatesPings, false);
assert.equal(flowRtlsMockAdapterContract.replaysClinicDays, false);
assert.equal(flowRtlsMockAdapterContract.readsLiveDevices, false);
assert.equal(flowRtlsMockAdapterContract.storesMovementData, false);

assert.equal(flowRtlsScreenShells.length, 5);
assert.deepEqual(flowRtlsScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(flowRtlsRuntimeRoutes.length, 5);
assert.deepEqual(flowRtlsRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(flowRtlsShellCatalog.module?.moduleId, 'M02');
assert(flowRtlsShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M02Health'));
assert(flowRtlsShellCatalog.events.some((event) => event.eventName === 'rtls.ping.received'));
assert(flowRtlsShellCatalog.events.some((event) => event.eventName === 'location.semantic.updated'));
assert(flowRtlsShellCatalog.events.some((event) => event.eventName === 'room.state.changed'));
assert(flowRtlsShellCatalog.events.some((event) => event.eventName === 'asset.located'));
assert(flowRtlsShellCatalog.events.some((event) => event.eventName === 'dwell.threshold.exceeded'));
assert(flowRtlsShellCatalog.databaseObjects.some((table) => table.name === 'aura.m02_rtls_tag'));
assert(flowRtlsShellCatalog.databaseObjects.some((table) => table.name === 'aura.m02_location_ping'));
assert(flowRtlsShellCatalog.databaseObjects.some((table) => table.name === 'aura.m02_room_state'));
assert.equal(flowRtlsShellCatalog.mockAdapter.adapterEnabled, false);
assert(flowRtlsShellCatalog.rbacGrants.some((grant) => grant.role === 'MA'));
assert(flowRtlsShellCatalog.tests.some((testRef) => testRef.testRef === 'M02_ui_core_behavior'));

for (const shell of flowRtlsScreenShells) {
  assert.equal(shell.moduleId, 'M02');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(flowRtlsRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(flowRtlsRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(flowRtlsStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('NP-required clinical decisions')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('rtls.ping.received'));
  assert(shell.sourceTrace.testRefs.includes('M02_ui_core_behavior'));
  assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
  assert(shell.detailBlueprint.viewModelFields.includes('approvalContext'));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not ingest RTLS pings')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not use RTLS alone')));
  assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not ingest RTLS pings')));
}

const liveClinicMap = getFlowRtlsScreenShell('M02-S01');
assert(liveClinicMap?.detailBlueprint, 'M02-S01 should expose static shell detail blueprint');
assert(liveClinicMap.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Visualization canvas')));
assert(liveClinicMap.detailBlueprint.primaryActions.includes('open location confidence'));
assert(liveClinicMap.detailBlueprint.primaryActions.includes('simulate location event'));
assert(liveClinicMap.detailBlueprint.primaryActions.includes('flag stale RTLS signal'));

const anchorHealthBoard = getFlowRtlsScreenShell('M02-S02');
assert(anchorHealthBoard?.detailBlueprint, 'M02-S02 should expose static shell detail blueprint');
assert(anchorHealthBoard.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Filter bar')));
assert(anchorHealthBoard.detailBlueprint.primaryActions.includes('flag stale RTLS signal'));
assert(anchorHealthBoard.sourceTrace.databaseObjects.includes('aura.m02_rtls_anchor'));

const confidenceTimeline = getFlowRtlsScreenShell('M02-S03');
assert(confidenceTimeline?.detailBlueprint, 'M02-S03 should expose static shell detail blueprint');
assert(confidenceTimeline.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Visualization canvas')));
assert(confidenceTimeline.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('confidence')));
assert(confidenceTimeline.sourceTrace.databaseObjects.includes('aura.m02_location_ping'));

const assetProximity = getFlowRtlsScreenShell('M02-S04');
assert(assetProximity?.detailBlueprint, 'M02-S04 should expose static shell detail blueprint');
assert(assetProximity.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Proximity or timeline panel')));
assert(assetProximity.detailBlueprint.primaryActions.includes('request equipment search review'));
assert(assetProximity.sourceTrace.databaseObjects.includes('aura.m02_asset_state'));

const simulationConsole = getFlowRtlsScreenShell('M02-S05');
assert(simulationConsole?.detailBlueprint, 'M02-S05 should expose static shell detail blueprint');
assert(simulationConsole.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Sticky context header')));
assert(simulationConsole.detailBlueprint.primaryActions.includes('simulate location event'));
assert(simulationConsole.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('Future mock-adapter behavior')));

assert.equal(getFlowRtlsScreenShell('M02-S01')?.route, '/app/m02/live-clinic-map');
assert.equal(getFlowRtlsRouteShell('/app/m02/rtls-simulation-console')?.screenId, 'M02-S05');
assert.equal(getFlowRtlsRouteShellBySlug('rtls-simulation-console')?.screenId, 'M02-S05');
assert.equal(getFlowRtlsScreenShell('UNKNOWN'), undefined);
assert.equal(getFlowRtlsRouteShell('/unknown'), undefined);
assert.equal(getFlowRtlsRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getFlowRtlsShellsForState('unknown-state'), []);
assert.equal(getFlowRtlsShellsForState('permission-denied').length, 5);

const rendered = renderFlowRtlsShell('M02-S01', { stateKey: 'permission-denied' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="Live clinic map shell"'));
assert(rendered?.includes('data-module-id="M02"'));
assert(rendered?.includes('data-screen-id="M02-S01"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderFlowRtlsShell('M02-S01', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderFlowRtlsShell('UNKNOWN'), undefined);

const validation = validateFlowRtlsShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(flowRtlsShellCatalog);

console.log('AURA Flow RTLS web shell smoke checks passed');
