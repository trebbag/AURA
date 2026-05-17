import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M02ShellView } from '../app/m02-shell-view.js';
import {
  getFlowRtlsRouteShellBySlug,
  flowRtlsRuntimeRoutes,
  validateFlowRtlsShellCatalog
} from './flow-rtls-shells.mjs';

const expectedSlugs = [
  'live-clinic-map',
  'rtls-anchor-health-board',
  'location-confidence-timeline',
  'asset-proximity-view',
  'rtls-simulation-console'
];

assert.equal(flowRtlsRuntimeRoutes.length, 5);
assert.deepEqual(flowRtlsRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of flowRtlsRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M02');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);
  assert.equal(runtimeRoute.mockAdapterBoundaryImplemented, true);
  assert.equal(runtimeRoute.performsRtlsIngestion, false);
  assert.equal(runtimeRoute.callsVendorRtlsAdapter, false);
  assert.equal(runtimeRoute.callsAzureIotHub, false);
  assert.equal(runtimeRoute.readsEdgeGateway, false);
  assert.equal(runtimeRoute.buffersEdgeEvents, false);
  assert.equal(runtimeRoute.replaysEvents, false);
  assert.equal(runtimeRoute.normalizesLocationPings, false);
  assert.equal(runtimeRoute.computesSemanticLocation, false);
  assert.equal(runtimeRoute.computesRoomState, false);
  assert.equal(runtimeRoute.computesAssetState, false);
  assert.equal(runtimeRoute.computesDwellIntervals, false);
  assert.equal(runtimeRoute.computesFlowSignals, false);
  assert.equal(runtimeRoute.publishesLocationEvents, false);
  assert.equal(runtimeRoute.simulatesLocationEvents, false);
  assert.equal(runtimeRoute.performsLiveRtlsReads, false);
  assert.equal(runtimeRoute.performsPatientTracking, false);
  assert.equal(runtimeRoute.performsIndividualStaffLookup, false);
  assert.equal(runtimeRoute.performsStaffProductivityScoring, false);
  assert.equal(runtimeRoute.exposesUnnecessaryPhi, false);
  assert.equal(runtimeRoute.assignsRooms, false);
  assert.equal(runtimeRoute.performsOptimizerRoomAssignment, false);
  assert.equal(runtimeRoute.overridesInfectionShield, false);
  assert.equal(runtimeRoute.determinesClinicalAppropriateness, false);
  assert.equal(runtimeRoute.performsClinicalDecisioning, false);
  assert.equal(runtimeRoute.performsBillingCodingOrClaimActions, false);

  const shell = getFlowRtlsRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M02ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('API calls'));
  assert(markup.includes('RTLS ingestion'));
  assert(markup.includes('vendor adapter calls'));
  assert(markup.includes('Azure IoT Hub calls'));
  assert(markup.includes('edge gateway reads'));
  assert(markup.includes('event buffering or replay'));
  assert(markup.includes('location ping normalization'));
  assert(markup.includes('semantic-location computation'));
  assert(markup.includes('room-state computation'));
  assert(markup.includes('asset-state computation'));
  assert(markup.includes('dwell-interval computation'));
  assert(markup.includes('live device reads'));
  assert(markup.includes('individual staff lookup'));
  assert(markup.includes('staff productivity scoring'));
  assert(markup.includes('room assignment'));
  assert(markup.includes('clinical decisions'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('copilotContext'));
  assert(markup.includes('State Behavior Source Map'));
  assert(markup.includes('permission-denied: Show a non-PHI denial message'));
  assert(markup.includes('Do not ingest RTLS pings'));
  assert(markup.includes('Do not use RTLS alone'));

  if (shell.screenId === 'M02-S01') {
    assert(markup.includes('Live clinic map'));
    assert(markup.includes('Visualization canvas'));
  }

  if (shell.screenId === 'M02-S02') {
    assert(markup.includes('RTLS anchor health board'));
    assert(markup.includes('flag stale RTLS signal'));
  }

  if (shell.screenId === 'M02-S03') {
    assert(markup.includes('Location confidence timeline'));
    assert(markup.includes('confidence'));
  }

  if (shell.screenId === 'M02-S04') {
    assert(markup.includes('Asset proximity view'));
    assert(markup.includes('request equipment search review'));
  }

  if (shell.screenId === 'M02-S05') {
    assert(markup.includes('RTLS simulation console'));
    assert(markup.includes('Future mock-adapter behavior'));
  }
}

assert.equal(getFlowRtlsRouteShellBySlug('unknown'), undefined);

const validation = validateFlowRtlsShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA Flow RTLS runtime shell smoke checks passed');
