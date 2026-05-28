import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M16RoomingWorkbenchClient } from '../../app/m16-rooming-workbench-client.js';
import { getRoomingRouteShellBySlug, roomingRuntimeRoutes } from '../rooming-shells.mjs';
import { validateM16SyntheticRoomingWorkbench } from '../m16-m17-synthetic-workflows.mjs';
import {
  buildSyntheticRoomingInitialState,
  deriveRoomingProductView,
  syntheticRoomingReducer,
  syntheticRoomingRuntimeSafety
} from '../state/useSyntheticRoomingStore.js';

const clientSource = readFileSync(new URL('../../app/m16-rooming-workbench-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticRoomingStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M16-S01', ['MA Rooming Cockpit', 'Rooming operational summary', 'Synthetic Rooming patient cards', 'Rooming caveat handling']],
  ['M16-S02', ['Telehealth Pre-Rooming Panel', 'Telehealth pre-rooming readiness', 'telehealth_identity_verification_disabled', 'disabled_virtual_rooming_completion']],
  ['M16-S03', ['Vitals Protocol Assistant', 'Vitals protocol placeholders', 'No vitals recording', 'Clinical safety boundary']],
  ['M16-S04', ['Standing Order Panel', 'Standing-order safety boundary', 'No order execution', 'Human review required']],
  ['M16-S05', ['Final NP Handoff Screen', 'One-page NP handoff preview', 'Staff-completed prep', 'NP decisions needed']]
]);

for (const route of roomingRuntimeRoutes) {
  const shell = getRoomingRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M16RoomingWorkbenchClient, { runtimeRoutes: roomingRuntimeRoutes, shell }));

  assert(markup.includes('data-m16-product-module-ui="true"'), `${shell.screenId} missing M16 product marker`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-workbench-id="m16-synthetic-rooming-workbench"'), `${shell.screenId} missing workbench id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic rooming cards`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing blocked synthetic rooming card`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('No API calls'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('No vitals recording'), `${shell.screenId} missing vitals boundary`);
  assert(markup.includes('No screening completion'), `${shell.screenId} missing screening boundary`);
  assert(markup.includes('No standing orders'), `${shell.screenId} missing standing-order boundary`);
  assert(markup.includes('No rooming completion'), `${shell.screenId} missing rooming completion boundary`);
  assert(markup.includes('No handoff finalization'), `${shell.screenId} missing handoff boundary`);
  assert(markup.includes('No writeback'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'Product behavior is not implemented', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticRoomingRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedStore = JSON.stringify(deriveRoomingProductView(buildSyntheticRoomingInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID']) {
  assert(!serializedStore.includes(forbiddenPhi), `rooming view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticRoomingInitialState();
const selected = syntheticRoomingReducer(initial, { type: 'select_visit', visitKey: 'synthetic-visit-d' });
assert.equal(selected.selectedVisitKey, 'synthetic-visit-d');

const reviewed = syntheticRoomingReducer(selected, { type: 'mark_item_reviewed', visitKey: 'synthetic-visit-d', itemKey: 'telehealth' });
assert(reviewed.reviewedItems.includes('synthetic-visit-d:telehealth'));
assert(!initial.reviewedItems.includes('synthetic-visit-d:telehealth'));

const lane = syntheticRoomingReducer(reviewed, { type: 'set_rooming_lane', visitKey: 'synthetic-visit-d', lane: 'red' });
assert.equal(deriveRoomingProductView(lane).selectedLane, 'red');

const caveat = syntheticRoomingReducer(lane, { type: 'add_caveat', visitKey: 'synthetic-visit-d' });
assert.equal(caveat.caveats[0].label, 'Local synthetic rooming caveat');

const discussed = syntheticRoomingReducer(caveat, { type: 'mark_caveat_discussed', caveatKey: caveat.caveats[0].caveatKey });
assert.equal(discussed.caveats[0].discussed, true);

const assigned = syntheticRoomingReducer(discussed, { type: 'assign_owner', visitKey: 'synthetic-visit-d', ownerLabel: 'MA Pod 4' });
assert.equal(deriveRoomingProductView(assigned).selectedVisit.effectiveOwnerLabel, 'MA Pod 4');

const note = syntheticRoomingReducer(assigned, { type: 'add_handoff_note', visitKey: 'synthetic-visit-d', label: 'Local rooming handoff note' });
assert.equal(note.handoffNotes[0].label, 'Local rooming handoff note');

const verified = syntheticRoomingReducer(note, { type: 'mark_section_verified', visitKey: 'synthetic-visit-d', sectionKey: 'handoff' });
assert(verified.verifiedSections.includes('synthetic-visit-d:handoff'));

assert.equal(validateM16SyntheticRoomingWorkbench().ok, true);

console.log('AURA M16 full product module smoke checks passed');
