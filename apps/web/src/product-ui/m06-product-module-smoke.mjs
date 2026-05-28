import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M06AccessProductClient } from '../../app/m06-access-product-client.js';
import { getAccessRouteShellBySlug, accessRuntimeRoutes, validateAccessShellCatalog } from '../access-shells.mjs';
import {
  buildSyntheticAccessInitialState,
  deriveSyntheticAccessView,
  syntheticAccessReducer,
  syntheticAccessRuntimeSafety
} from '../state/useSyntheticAccessStore.js';

const clientSource = readFileSync(new URL('../../app/m06-access-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticAccessStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M06-S01', ['Smart Schedule Board', 'Synthetic smart schedule board', 'Schedule review without booking']],
  ['M06-S02', ['Capacity Simulator', 'Synthetic capacity simulator', 'Capacity review without simulation']],
  ['M06-S03', ['Visit Type Classifier', 'Synthetic visit type classifier', 'Visit type review without classification']],
  ['M06-S04', ['Slot Template Studio', 'Synthetic slot template studio', 'Slot template review without publishing']],
  ['M06-S05', ['Provider/MA Continuity Map', 'Synthetic provider MA continuity map', 'Continuity review without assignment']]
]);

for (const route of accessRuntimeRoutes) {
  const shell = getAccessRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M06AccessProductClient, { runtimeRoutes: accessRuntimeRoutes, shell }));

  assert(markup.includes('data-m06-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M06"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-access-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic Access card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing human-review synthetic Access card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('appointment.requested'), `${shell.screenId} missing appointment requested event trace`);
  assert(markup.includes('visit.type.classified'), `${shell.screenId} missing visit type event trace`);
  assert(markup.includes('slot.reserved'), `${shell.screenId} missing slot event trace`);
  assert(markup.includes('schedule.risk.scored'), `${shell.screenId} missing schedule risk event trace`);
  assert(markup.includes('appointment.booked'), `${shell.screenId} missing appointment booked event trace`);
  assert(markup.includes('Do not classify visit types'), `${shell.screenId} missing Access guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('visit type classification=false'), `${shell.screenId} missing classification boundary`);
  assert(markup.includes('capacity simulation=false'), `${shell.screenId} missing capacity boundary`);
  assert(markup.includes('schedule risk scoring=false'), `${shell.screenId} missing schedule risk boundary`);
  assert(markup.includes('slot reservation=false'), `${shell.screenId} missing slot boundary`);
  assert(markup.includes('appointment booking=false'), `${shell.screenId} missing appointment boundary`);
  assert(markup.includes('slot template publishing=false'), `${shell.screenId} missing template boundary`);
  assert(markup.includes('patient messages=false'), `${shell.screenId} missing patient-message boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('AI execution=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('clinical decisions=false'), `${shell.screenId} missing clinical boundary`);
  assert(markup.includes('medical necessity decisions=false'), `${shell.screenId} missing medical necessity boundary`);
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

for (const [key, value] of Object.entries(syntheticAccessRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticAccessView(buildSyntheticAccessInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'secret value', 'token', 'payload snippet']) {
  assert(!serializedView.includes(forbiddenPhi), `Access view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticAccessInitialState();
const selected = syntheticAccessReducer(initial, { type: 'select_access', accessKey: 'access-context-d' });
assert.equal(selected.selectedAccessKey, 'access-context-d');

const reviewed = syntheticAccessReducer(selected, { type: 'mark_evidence_reviewed', accessKey: 'access-context-d', itemKey: 'appointment-request' });
assert(reviewed.reviewedEvidence.includes('access-context-d:appointment-request'));
assert(!initial.reviewedEvidence.includes('access-context-d:appointment-request'));

const lane = syntheticAccessReducer(reviewed, { type: 'set_access_lane', accessKey: 'access-context-d', laneLabel: 'access_ready' });
assert.equal(deriveSyntheticAccessView(lane).selectedRow.effectiveLaneLabel, 'access_ready');

const assigned = syntheticAccessReducer(lane, { type: 'assign_owner', accessKey: 'access-context-d', ownerLabel: 'Access Coordinator' });
assert.equal(deriveSyntheticAccessView(assigned).selectedRow.effectiveOwnerLabel, 'Access Coordinator');

let state = syntheticAccessReducer(assigned, { type: 'add_schedule_note', accessKey: 'access-context-d', label: 'Local schedule note' });
assert.equal(state.scheduleNotes[0].label, 'Local schedule note');
state = syntheticAccessReducer(state, { type: 'add_capacity_note', accessKey: 'access-context-d', label: 'Local capacity note' });
assert.equal(state.capacityNotes[0].label, 'Local capacity note');
state = syntheticAccessReducer(state, { type: 'add_classification_note', accessKey: 'access-context-d', label: 'Local classification note' });
assert.equal(state.classificationNotes[0].label, 'Local classification note');
state = syntheticAccessReducer(state, { type: 'add_template_note', accessKey: 'access-context-d', label: 'Local template note' });
assert.equal(state.templateNotes[0].label, 'Local template note');
state = syntheticAccessReducer(state, { type: 'add_continuity_note', accessKey: 'access-context-d', label: 'Local continuity note' });
assert.equal(state.continuityNotes[0].label, 'Local continuity note');

assert.equal(validateAccessShellCatalog().ok, true);

console.log('AURA M06 full product module smoke checks passed');
