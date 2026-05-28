import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M14InfectionShieldProductClient } from '../../app/m14-infectionshield-product-client.js';
import { getInfectionShieldRouteShellBySlug, infectionShieldRuntimeRoutes } from '../infectionshield-shells.mjs';
import { validateM14SyntheticInfectionShieldSlice } from '../m14-synthetic-infectionshield-slice.mjs';
import {
  buildSyntheticInfectionShieldInitialState,
  deriveSyntheticInfectionShieldView,
  syntheticInfectionShieldReducer,
  syntheticInfectionShieldRuntimeSafety
} from '../state/useSyntheticInfectionShieldStore.js';

const clientSource = readFileSync(new URL('../../app/m14-infectionshield-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticInfectionShieldStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M14-S01', ['InfectionShield Room Board', 'Synthetic InfectionShield room board', 'Room safety review without release']],
  ['M14-S02', ['PPE Readiness Panel', 'Synthetic PPE readiness panel', 'PPE review without confirmation']],
  ['M14-S03', ['Cleaning Task Board', 'Synthetic cleaning task board', 'Cleaning review without task execution']],
  ['M14-S04', ['Exposure Reconstruction Graph', 'Synthetic exposure reconstruction graph', 'Exposure review without reconstruction']],
  ['M14-S05', ['Equipment Contamination Queue', 'Synthetic equipment contamination queue', 'Equipment review without release']]
]);

for (const route of infectionShieldRuntimeRoutes) {
  const shell = getInfectionShieldRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M14InfectionShieldProductClient, { runtimeRoutes: infectionShieldRuntimeRoutes, shell }));

  assert(markup.includes('data-m14-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing depth marker`);
  assert(markup.includes('data-module-depth-client="M14"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-next-clinic-day-vertical-slice-id="m14-synthetic-infectionshield-vertical-slice"'), `${shell.screenId} missing clinic-day marker`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic InfectionShield card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing hard-stop synthetic InfectionShield card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing synthetic full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('infection.screen.completed'), `${shell.screenId} missing infection event trace`);
  assert(markup.includes('room.clean.verified'), `${shell.screenId} missing room clean event trace`);
  assert(markup.includes('Do not screen infection risk'), `${shell.screenId} missing preserved guardrail text`);
  assert(markup.includes('Do not reconstruct exposure windows'), `${shell.screenId} missing exposure guardrail text`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('live RTLS ingestion=false'), `${shell.screenId} missing RTLS boundary`);
  assert(markup.includes('infection risk screening=false'), `${shell.screenId} missing screening boundary`);
  assert(markup.includes('direct rooming decision=false'), `${shell.screenId} missing direct-rooming boundary`);
  assert(markup.includes('room assignment=false'), `${shell.screenId} missing room assignment boundary`);
  assert(markup.includes('room release=false'), `${shell.screenId} missing room release boundary`);
  assert(markup.includes('cleaning task creation=false'), `${shell.screenId} missing cleaning task boundary`);
  assert(markup.includes('room clean verification=false'), `${shell.screenId} missing room verification boundary`);
  assert(markup.includes('contact timer start=false'), `${shell.screenId} missing contact timer boundary`);
  assert(markup.includes('PPE confirmation=false'), `${shell.screenId} missing PPE confirmation boundary`);
  assert(markup.includes('PPE inventory update=false'), `${shell.screenId} missing PPE inventory boundary`);
  assert(markup.includes('equipment cleaning record=false'), `${shell.screenId} missing equipment cleaning boundary`);
  assert(markup.includes('exposure reconstruction=false'), `${shell.screenId} missing exposure reconstruction boundary`);
  assert(markup.includes('exposure window calculation=false'), `${shell.screenId} missing exposure window boundary`);
  assert(markup.includes('staff location analytics=false'), `${shell.screenId} missing staff location boundary`);
  assert(markup.includes('patient instruction=false'), `${shell.screenId} missing patient instruction boundary`);
  assert(markup.includes('infection-control policy override=false'), `${shell.screenId} missing policy override boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('AI execution=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  assert(markup.includes('Required Layout Zones'), `${shell.screenId} missing preserved source detail`);
  assert(markup.includes('View Model Fields'), `${shell.screenId} missing source field detail`);
  assert(markup.includes('State Behavior Source Map'), `${shell.screenId} missing source state detail`);
  assert(markup.includes('Guardrails Kept Disabled'), `${shell.screenId} missing disabled guardrails`);
  assert(markup.includes('permission-denied'), `${shell.screenId} missing permission-denied state`);
  assert(markup.match(/human review/i), `${shell.screenId} missing human-review marker`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticInfectionShieldRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticInfectionShieldView(buildSyntheticInfectionShieldInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'coordinates']) {
  assert(!serializedView.includes(forbiddenPhi), `InfectionShield view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticInfectionShieldInitialState();
const selected = syntheticInfectionShieldReducer(initial, { type: 'select_safety_item', safetyItemKey: 'safety-context-d' });
assert.equal(selected.selectedSafetyItemKey, 'safety-context-d');

const reviewed = syntheticInfectionShieldReducer(selected, { type: 'mark_evidence_reviewed', safetyItemKey: 'safety-context-d', itemKey: 'room' });
assert(reviewed.reviewedEvidence.includes('safety-context-d:room'));
assert(!initial.reviewedEvidence.includes('safety-context-d:room'));

const lane = syntheticInfectionShieldReducer(reviewed, { type: 'set_safety_lane', safetyItemKey: 'safety-context-d', laneLabel: 'ready_for_safety_review' });
assert.equal(deriveSyntheticInfectionShieldView(lane).selectedRow.effectiveLaneLabel, 'ready_for_safety_review');

const assigned = syntheticInfectionShieldReducer(lane, { type: 'assign_owner', safetyItemKey: 'safety-context-d', ownerLabel: 'Infection Preventionist' });
assert.equal(deriveSyntheticInfectionShieldView(assigned).selectedRow.effectiveOwnerLabel, 'Infection Preventionist');

const roomNote = syntheticInfectionShieldReducer(assigned, { type: 'add_room_note', safetyItemKey: 'safety-context-d', label: 'Local room safety note' });
assert.equal(roomNote.roomNotes[0].label, 'Local room safety note');

const ppeNote = syntheticInfectionShieldReducer(roomNote, { type: 'add_ppe_note', safetyItemKey: 'safety-context-d', label: 'Local PPE note' });
assert.equal(ppeNote.ppeNotes[0].label, 'Local PPE note');

const cleaningNote = syntheticInfectionShieldReducer(ppeNote, { type: 'add_cleaning_note', safetyItemKey: 'safety-context-d', label: 'Local cleaning note' });
assert.equal(cleaningNote.cleaningNotes[0].label, 'Local cleaning note');

const exposureNote = syntheticInfectionShieldReducer(cleaningNote, { type: 'add_exposure_note', safetyItemKey: 'safety-context-d', label: 'Local exposure note' });
assert.equal(exposureNote.exposureNotes[0].label, 'Local exposure note');

const equipmentNote = syntheticInfectionShieldReducer(exposureNote, { type: 'add_equipment_note', safetyItemKey: 'safety-context-d', label: 'Local equipment note' });
assert.equal(equipmentNote.equipmentNotes[0].label, 'Local equipment note');

const section = syntheticInfectionShieldReducer(equipmentNote, { type: 'mark_section_reviewed', safetyItemKey: 'safety-context-d', sectionKey: 'equipment' });
assert(section.reviewedSections.includes('safety-context-d:equipment'));

assert.equal(validateM14SyntheticInfectionShieldSlice().ok, true);

console.log('AURA M14 full product module smoke checks passed');
