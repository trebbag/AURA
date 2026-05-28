import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M02FlowRtlsProductClient } from '../../app/m02-flow-rtls-product-client.js';
import { flowRtlsRuntimeRoutes, getFlowRtlsRouteShellBySlug, validateFlowRtlsShellCatalog } from '../flow-rtls-shells.mjs';
import {
  buildSyntheticFlowRtlsInitialState,
  deriveSyntheticFlowRtlsView,
  syntheticFlowRtlsReducer,
  syntheticFlowRtlsRuntimeSafety
} from '../state/useSyntheticFlowRtlsStore.js';

const clientSource = readFileSync(new URL('../../app/m02-flow-rtls-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticFlowRtlsStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M02-S01', ['Live Clinic Map', 'Synthetic live clinic map', 'Clinic map review without live map values']],
  ['M02-S02', ['RTLS Anchor Health Board', 'Synthetic RTLS anchor health board', 'Anchor health review without device reads']],
  ['M02-S03', ['Location Confidence Timeline', 'Synthetic location confidence timeline', 'Confidence review without computation']],
  ['M02-S04', ['Asset Proximity View', 'Synthetic asset proximity view', 'Asset proximity review without live search']],
  ['M02-S05', ['RTLS Simulation Console', 'Synthetic RTLS simulation console', 'Simulation review without execution']]
]);

for (const route of flowRtlsRuntimeRoutes) {
  const shell = getFlowRtlsRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M02FlowRtlsProductClient, { runtimeRoutes: flowRtlsRuntimeRoutes, shell }));

  assert(markup.includes('data-m02-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing depth marker`);
  assert(markup.includes('data-module-depth-client="M02"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-flow-rtls-mock-adapter-enabled="false"'), `${shell.screenId} mock adapter must stay disabled`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic Flow RTLS card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing hard-stop synthetic Flow RTLS card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing synthetic full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('rtls.ping.received'), `${shell.screenId} missing RTLS event trace`);
  assert(markup.includes('location.semantic.updated'), `${shell.screenId} missing semantic location event trace`);
  assert(markup.includes('room.state.changed'), `${shell.screenId} missing room-state event trace`);
  assert(markup.includes('Do not ingest RTLS pings'), `${shell.screenId} missing RTLS ingestion guardrail`);
  assert(markup.includes('Do not use RTLS alone'), `${shell.screenId} missing RTLS-alone guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('RTLS ingestion=false'), `${shell.screenId} missing RTLS boundary`);
  assert(markup.includes('vendor adapter calls=false'), `${shell.screenId} missing vendor boundary`);
  assert(markup.includes('Azure IoT Hub calls=false'), `${shell.screenId} missing IoT boundary`);
  assert(markup.includes('edge gateway reads=false'), `${shell.screenId} missing edge boundary`);
  assert(markup.includes('event buffering or replay=false'), `${shell.screenId} missing replay boundary`);
  assert(markup.includes('location ping normalization=false'), `${shell.screenId} missing normalization boundary`);
  assert(markup.includes('semantic-location computation=false'), `${shell.screenId} missing semantic location boundary`);
  assert(markup.includes('room-state computation=false'), `${shell.screenId} missing room state boundary`);
  assert(markup.includes('asset-state computation=false'), `${shell.screenId} missing asset state boundary`);
  assert(markup.includes('dwell-interval computation=false'), `${shell.screenId} missing dwell boundary`);
  assert(markup.includes('live device reads=false'), `${shell.screenId} missing live device boundary`);
  assert(markup.includes('individual staff lookup=false'), `${shell.screenId} missing staff lookup boundary`);
  assert(markup.includes('staff productivity scoring=false'), `${shell.screenId} missing staff productivity boundary`);
  assert(markup.includes('room assignment=false'), `${shell.screenId} missing room assignment boundary`);
  assert(markup.includes('clinical decisions=false'), `${shell.screenId} missing clinical boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('AI execution=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  assert(markup.includes('Required Layout Zones'), `${shell.screenId} missing preserved source detail`);
  assert(markup.includes('View Model Fields'), `${shell.screenId} missing source field detail`);
  assert(markup.includes('copilotContext'), `${shell.screenId} missing copilot context source field`);
  assert(markup.includes('State Behavior Source Map'), `${shell.screenId} missing source state detail`);
  assert(markup.includes('Guardrails Kept Disabled'), `${shell.screenId} missing disabled guardrails`);
  assert(markup.includes('permission-denied: Show a non-PHI denial message'), `${shell.screenId} missing permission-denied source behavior`);
  assert(markup.match(/human review/i), `${shell.screenId} missing human-review marker`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticFlowRtlsRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticFlowRtlsView(buildSyntheticFlowRtlsInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'coordinates']) {
  assert(!serializedView.includes(forbiddenPhi), `Flow RTLS view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticFlowRtlsInitialState();
const selected = syntheticFlowRtlsReducer(initial, { type: 'select_flow_item', flowItemKey: 'flow-rtls-context-d' });
assert.equal(selected.selectedFlowItemKey, 'flow-rtls-context-d');

const reviewed = syntheticFlowRtlsReducer(selected, { type: 'mark_evidence_reviewed', flowItemKey: 'flow-rtls-context-d', itemKey: 'map' });
assert(reviewed.reviewedEvidence.includes('flow-rtls-context-d:map'));
assert(!initial.reviewedEvidence.includes('flow-rtls-context-d:map'));

const lane = syntheticFlowRtlsReducer(reviewed, { type: 'set_flow_lane', flowItemKey: 'flow-rtls-context-d', laneLabel: 'ready_for_map_review' });
assert.equal(deriveSyntheticFlowRtlsView(lane).selectedRow.effectiveLaneLabel, 'ready_for_map_review');

const assigned = syntheticFlowRtlsReducer(lane, { type: 'assign_owner', flowItemKey: 'flow-rtls-context-d', ownerLabel: 'RTLS Administrator' });
assert.equal(deriveSyntheticFlowRtlsView(assigned).selectedRow.effectiveOwnerLabel, 'RTLS Administrator');

const mapNote = syntheticFlowRtlsReducer(assigned, { type: 'add_map_note', flowItemKey: 'flow-rtls-context-d', label: 'Local map note' });
assert.equal(mapNote.mapNotes[0].label, 'Local map note');

const anchorNote = syntheticFlowRtlsReducer(mapNote, { type: 'add_anchor_note', flowItemKey: 'flow-rtls-context-d', label: 'Local anchor note' });
assert.equal(anchorNote.anchorNotes[0].label, 'Local anchor note');

const confidenceNote = syntheticFlowRtlsReducer(anchorNote, { type: 'add_confidence_note', flowItemKey: 'flow-rtls-context-d', label: 'Local confidence note' });
assert.equal(confidenceNote.confidenceNotes[0].label, 'Local confidence note');

const assetNote = syntheticFlowRtlsReducer(confidenceNote, { type: 'add_asset_note', flowItemKey: 'flow-rtls-context-d', label: 'Local asset note' });
assert.equal(assetNote.assetNotes[0].label, 'Local asset note');

const simulationNote = syntheticFlowRtlsReducer(assetNote, { type: 'add_simulation_note', flowItemKey: 'flow-rtls-context-d', label: 'Local simulation note' });
assert.equal(simulationNote.simulationNotes[0].label, 'Local simulation note');

const section = syntheticFlowRtlsReducer(simulationNote, { type: 'mark_section_reviewed', flowItemKey: 'flow-rtls-context-d', sectionKey: 'simulation' });
assert(section.reviewedSections.includes('flow-rtls-context-d:simulation'));

assert.equal(validateFlowRtlsShellCatalog().ok, true);

console.log('AURA M02 full product module smoke checks passed');
