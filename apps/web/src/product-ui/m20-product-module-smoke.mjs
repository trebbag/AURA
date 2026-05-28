import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M20AssetOpsProductClient } from '../../app/m20-assetops-product-client.js';
import { assetOpsRuntimeRoutes, getAssetOpsRouteShellBySlug, validateAssetOpsShellCatalog } from '../assetops-shells.mjs';
import {
  buildSyntheticAssetOpsInitialState,
  deriveSyntheticAssetOpsView,
  syntheticAssetOpsReducer,
  syntheticAssetOpsRuntimeSafety
} from '../state/useSyntheticAssetOpsStore.js';

const clientSource = readFileSync(new URL('../../app/m20-assetops-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticAssetOpsStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M20-S01', ['Asset Command Board', 'Synthetic asset command board', 'Asset command review without asset assignment']],
  ['M20-S02', ['Supply Par-Level Panel', 'Synthetic supply par-level panel', 'Supply readiness review without par updates']],
  ['M20-S03', ['EVS Turnover Queue', 'Synthetic EVS turnover queue', 'EVS turnover review without workflow routing']],
  ['M20-S04', ['Equipment Cleaning Status', 'Synthetic equipment cleaning status', 'Equipment cleaning review without cleaning record creation']],
  ['M20-S05', ['Inventory Event Timeline', 'Synthetic inventory event timeline', 'Inventory timeline review without event publication']]
]);

for (const route of assetOpsRuntimeRoutes) {
  const shell = getAssetOpsRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M20AssetOpsProductClient, { runtimeRoutes: assetOpsRuntimeRoutes, shell }));

  assert(markup.includes('data-m20-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing depth marker`);
  assert(markup.includes('data-module-depth-client="M20"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-assetops-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic AssetOps card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing hard-stop synthetic AssetOps card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing synthetic full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('asset.assigned'), `${shell.screenId} missing asset event trace`);
  assert(markup.includes('equipment.cleaning.required'), `${shell.screenId} missing equipment event trace`);
  assert(markup.includes('supply.low'), `${shell.screenId} missing supply event trace`);
  assert(markup.includes('maintenance.required'), `${shell.screenId} missing maintenance event trace`);
  assert(markup.includes('Do not assign assets'), `${shell.screenId} missing asset assignment guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('RTLS ingestion=false'), `${shell.screenId} missing RTLS boundary`);
  assert(markup.includes('inventory system calls=false'), `${shell.screenId} missing inventory boundary`);
  assert(markup.includes('Azure IoT Hub calls=false'), `${shell.screenId} missing IoT boundary`);
  assert(markup.includes('edge gateway reads=false'), `${shell.screenId} missing edge boundary`);
  assert(markup.includes('asset assignment=false'), `${shell.screenId} missing assignment boundary`);
  assert(markup.includes('par-level updates=false'), `${shell.screenId} missing par boundary`);
  assert(markup.includes('EVS turnover routing=false'), `${shell.screenId} missing EVS boundary`);
  assert(markup.includes('equipment cleaning status changes=false'), `${shell.screenId} missing cleaning boundary`);
  assert(markup.includes('maintenance task creation=false'), `${shell.screenId} missing maintenance boundary`);
  assert(markup.includes('inventory level updates=false'), `${shell.screenId} missing inventory update boundary`);
  assert(markup.includes('room release=false'), `${shell.screenId} missing room release boundary`);
  assert(markup.includes('charge evidence creation=false'), `${shell.screenId} missing charge evidence boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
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

for (const [key, value] of Object.entries(syntheticAssetOpsRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticAssetOpsView(buildSyntheticAssetOpsInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'serial number', 'coordinates']) {
  assert(!serializedView.includes(forbiddenPhi), `AssetOps view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticAssetOpsInitialState();
const selected = syntheticAssetOpsReducer(initial, { type: 'select_asset_item', assetItemKey: 'assetops-context-d' });
assert.equal(selected.selectedAssetItemKey, 'assetops-context-d');

const reviewed = syntheticAssetOpsReducer(selected, { type: 'mark_evidence_reviewed', assetItemKey: 'assetops-context-d', itemKey: 'room' });
assert(reviewed.reviewedEvidence.includes('assetops-context-d:room'));
assert(!initial.reviewedEvidence.includes('assetops-context-d:room'));

const lane = syntheticAssetOpsReducer(reviewed, { type: 'set_asset_lane', assetItemKey: 'assetops-context-d', laneLabel: 'ready_for_asset_review' });
assert.equal(deriveSyntheticAssetOpsView(lane).selectedRow.effectiveLaneLabel, 'ready_for_asset_review');

const assigned = syntheticAssetOpsReducer(lane, { type: 'assign_owner', assetItemKey: 'assetops-context-d', ownerLabel: 'Inventory Manager' });
assert.equal(deriveSyntheticAssetOpsView(assigned).selectedRow.effectiveOwnerLabel, 'Inventory Manager');

const roomNote = syntheticAssetOpsReducer(assigned, { type: 'add_room_note', assetItemKey: 'assetops-context-d', label: 'Local room note' });
assert.equal(roomNote.roomNotes[0].label, 'Local room note');

const equipmentNote = syntheticAssetOpsReducer(roomNote, { type: 'add_equipment_note', assetItemKey: 'assetops-context-d', label: 'Local equipment note' });
assert.equal(equipmentNote.equipmentNotes[0].label, 'Local equipment note');

const supplyNote = syntheticAssetOpsReducer(equipmentNote, { type: 'add_supply_note', assetItemKey: 'assetops-context-d', label: 'Local supply note' });
assert.equal(supplyNote.supplyNotes[0].label, 'Local supply note');

const cleaningNote = syntheticAssetOpsReducer(supplyNote, { type: 'add_cleaning_note', assetItemKey: 'assetops-context-d', label: 'Local cleaning note' });
assert.equal(cleaningNote.cleaningNotes[0].label, 'Local cleaning note');

const maintenanceNote = syntheticAssetOpsReducer(cleaningNote, { type: 'add_maintenance_note', assetItemKey: 'assetops-context-d', label: 'Local maintenance note' });
assert.equal(maintenanceNote.maintenanceNotes[0].label, 'Local maintenance note');

const inventoryNote = syntheticAssetOpsReducer(maintenanceNote, { type: 'add_inventory_note', assetItemKey: 'assetops-context-d', label: 'Local inventory note' });
assert.equal(inventoryNote.inventoryNotes[0].label, 'Local inventory note');

const section = syntheticAssetOpsReducer(inventoryNote, { type: 'mark_section_reviewed', assetItemKey: 'assetops-context-d', sectionKey: 'inventory' });
assert(section.reviewedSections.includes('assetops-context-d:inventory'));

assert.equal(validateAssetOpsShellCatalog().ok, true);

console.log('AURA M20 full product module smoke checks passed');
